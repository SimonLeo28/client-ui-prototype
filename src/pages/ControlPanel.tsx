import { AppLayout } from "@/components/AppLayout";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { useProduction, Batch } from "@/context/ProductionContext";
import { useNavigate } from "react-router-dom";
import {
  Play,
  Pause,
  CheckCircle2,
  Package,
  Timer,
  Zap,
  Clock,
  BarChart3,
  Image,
} from "lucide-react";
import { cn } from "@/lib/utils";

const formatDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
};

const ControlPanel = () => {
  const { batches, updateBatchStatus } = useProduction();
  const navigate = useNavigate();
  const activeBatches = batches.filter((b) => b.status !== "Completed");

  return (
    <AppLayout>
      <div className="animate-fade-in space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Production Control Dashboard</h1>
            <p className="text-sm text-muted-foreground">Monitor and control active production batches</p>
          </div>
          <Button variant="control" onClick={() => navigate("/reports")} className="gap-2">
            <BarChart3 className="w-4 h-4" /> View Reports
          </Button>
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Active Batches" value={activeBatches.length} icon={Package} accentColor="cyan" />
          <MetricCard title="Running" value={batches.filter((b) => b.status === "Running").length} icon={Zap} accentColor="green" />
          <MetricCard title="Total Pallets" value={batches.reduce((s, b) => s + b.palletCount, 0)} icon={Package} accentColor="yellow" />
          <MetricCard title="Avg Rate" value={`${Math.round(batches.filter(b => b.productionRate > 0).reduce((s, b) => s + b.productionRate, 0) / Math.max(batches.filter(b => b.productionRate > 0).length, 1))} c/h`} icon={Timer} accentColor="cyan" />
        </div>

        {/* Active Batches */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {batches.map((batch) => (
            <BatchCard key={batch.id} batch={batch} onStatusChange={updateBatchStatus} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

const BatchCard = ({
  batch,
  onStatusChange,
}: {
  batch: Batch;
  onStatusChange: (id: string, status: Batch["status"]) => void;
}) => {
  const isRunning = batch.status === "Running";
  const isPaused = batch.status === "Paused";
  const isCompleted = batch.status === "Completed";

  return (
    <div
      className={cn(
        "card-industrial transition-all duration-300",
        isRunning && "border-success/30 glow-cyan-sm",
        isPaused && "border-warning/30"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{batch.batchNumber}</h3>
            <StatusBadge status={batch.status} />
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">{batch.sapSkuCode} · {batch.line}</p>
        </div>
        <div className="text-xs text-muted-foreground text-right">
          <p>{batch.pack}</p>
          <p>{batch.flavor}</p>
        </div>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-muted/50 rounded-lg p-3 text-center">
          <Package className="w-4 h-4 text-primary mx-auto mb-1" />
          <p className="text-lg font-bold text-foreground">{batch.palletCount}</p>
          <p className="text-[10px] text-muted-foreground">Pallets</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-3 text-center">
          <Zap className="w-4 h-4 text-success mx-auto mb-1" />
          <p className="text-lg font-bold text-foreground">{batch.productionRate}</p>
          <p className="text-[10px] text-muted-foreground">Cases/hr</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-3 text-center">
          <Clock className="w-4 h-4 text-warning mx-auto mb-1" />
          <p className="text-lg font-bold text-foreground">{formatDuration(batch.runningDuration)}</p>
          <p className="text-[10px] text-muted-foreground">Duration</p>
        </div>
      </div>

      {/* Start time */}
      {batch.startTime && (
        <p className="text-xs text-muted-foreground mb-3">
          Started: {batch.startTime.toLocaleString()}
        </p>
      )}

      {/* Saved images placeholder */}
      <div className="flex items-center gap-2 mb-4">
        <Image className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">{batch.palletCount > 0 ? `${Math.min(batch.palletCount, 5)} pallet images saved` : "No images"}</span>
      </div>

      {/* Controls */}
      {!isCompleted && (
        <div className="flex gap-2">
          {(batch.status === "Initial Entry" || batch.status === "Ready" || isPaused) && (
            <Button
              variant="success"
              size="sm"
              className="gap-1.5"
              onClick={() => onStatusChange(batch.id, "Running")}
            >
              <Play className="w-3.5 h-3.5" /> Start
            </Button>
          )}
          {isRunning && (
            <Button
              variant="warning"
              size="sm"
              className="gap-1.5"
              onClick={() => onStatusChange(batch.id, "Paused")}
            >
              <Pause className="w-3.5 h-3.5" /> Pause
            </Button>
          )}
          {(isRunning || isPaused) && (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => onStatusChange(batch.id, "Completed")}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Complete
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
