import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { useProduction } from "@/context/ProductionContext";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { ImageIcon, Package, Calendar, Download, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { toast } from "sonner";

// Generate placeholder pallet images for demo
const generatePalletImages = (batchId: string, count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${batchId}-img-${i + 1}`,
    palletNumber: i + 1,
    timestamp: new Date(Date.now() - (count - i) * 600000),
    url: `https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop&auto=format&q=80&sat=-100&bri=${-10 + i * 3}`,
  }));

const PalletImages = () => {
  const [downloadingBatch, setDownloadingBatch] = useState<string | null>(null);
  const { batches } = useProduction();

  const handleDownload = async (batch: typeof batchesWithImages[0]) => {
    setDownloadingBatch(batch.id);
    try {
      const zip = new JSZip();
      const folder = zip.folder(batch.batchNumber) as JSZip;

      const results = await Promise.allSettled(
        batch.images.map(async (img) => {
          const response = await fetch(img.url);
          const blob = await response.blob();
          folder.file(`pallet_${img.palletNumber}.jpg`, blob);
        })
      );

      const failed = results.filter((r) => r.status === "rejected").length;
      if (failed === batch.images.length) {
        toast.error("Failed to download images");
        return;
      }

      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `${batch.batchNumber}_pallets.zip`);
      toast.success(`Downloaded ${batch.images.length - failed} images`, {
        description: batch.batchNumber,
      });
    } catch {
      toast.error("Failed to create zip file");
    } finally {
      setDownloadingBatch(null);
    }
  };

  // Only show batches that have pallets
  const batchesWithImages = batches
    .filter((b) => b.palletCount > 0)
    .map((b) => ({
      ...b,
      images: generatePalletImages(b.id, Math.min(b.palletCount, 8)),
    }));

  return (
    <AppLayout>
      <div className="animate-fade-in space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
            <ImageIcon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pallet Images</h1>
            <p className="text-sm text-muted-foreground">
              All captured pallet images grouped by batch
            </p>
          </div>
        </div>

        {batchesWithImages.length === 0 ? (
          <div className="card-industrial flex flex-col items-center justify-center py-16 text-center">
            <ImageIcon className="w-12 h-12 text-muted-foreground/40 mb-3" />
            <p className="text-muted-foreground">No pallet images available yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Images will appear here as pallets are counted during production
            </p>
          </div>
        ) : (
          batchesWithImages.map((batch) => (
            <div key={batch.id} className="card-industrial space-y-4">
              {/* Batch header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted">
                    <Package className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold text-foreground">
                        {batch.batchNumber}
                      </h2>
                      <StatusBadge status={batch.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {batch.sapSkuCode} · {batch.line} · {batch.pack} · {batch.flavor}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    {batch.createdAt.toLocaleDateString()}
                    <span className="ml-2 text-primary font-medium">
                      {batch.images.length} image{batch.images.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <Button
                    variant="control"
                    size="sm"
                    className="gap-1.5"
                    disabled={downloadingBatch === batch.id}
                    onClick={() => handleDownload(batch)}
                  >
                    {downloadingBatch === batch.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Download className="w-3.5 h-3.5" />
                    )}
                    Download ZIP
                  </Button>
                </div>
              </div>

              {/* Image grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {batch.images.map((img) => (
                  <div
                    key={img.id}
                    className="group relative rounded-lg overflow-hidden border border-border/50 bg-muted/30 hover:border-primary/40 transition-all duration-200"
                  >
                    <div className="aspect-[4/3]">
                      <img
                        src={img.url}
                        alt={`Pallet ${img.palletNumber} — ${batch.batchNumber}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <p className="text-xs font-medium text-foreground">
                        Pallet #{img.palletNumber}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {img.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    {/* Pallet number badge */}
                    <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-background/70 text-[10px] font-medium text-foreground backdrop-blur-sm">
                      #{img.palletNumber}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </AppLayout>
  );
};

export default PalletImages;
