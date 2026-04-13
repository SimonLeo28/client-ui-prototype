import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { useProduction } from "@/context/ProductionContext";
import { toast } from "sonner";
import { ClipboardPlus, RotateCcw, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

const LINES = ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6", "Line 7"];
const PACKS = ["6-Pack", "12-Pack", "24-Pack", "48-Pack"];
const FLAVORS = ["Original", "Mango", "Lemon", "Strawberry", "Vanilla", "Mixed Berry"];
const SKU_CODES = ["SKU-1234", "SKU-4521", "SKU-7890", "SKU-3456", "SKU-6789"];

interface FormData {
  sapSkuCode: string;
  sapOrderNumber: string;
  batchNumber: string;
  line: string;
  pack: string;
  flavor: string;
  casesOnLastPallet: string;
}

const initial: FormData = {
  sapSkuCode: "",
  sapOrderNumber: "",
  batchNumber: "",
  line: "",
  pack: "",
  flavor: "",
  casesOnLastPallet: "",
};

const ProductionEntry = () => {
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const { addBatch } = useProduction();

  const set = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.sapSkuCode) e.sapSkuCode = "Required";
    if (!form.sapOrderNumber) e.sapOrderNumber = "Required";
    if (!form.batchNumber) e.batchNumber = "Required";
    if (!form.line) e.line = "Select a line";
    if (!form.pack) e.pack = "Select a pack";
    if (!form.flavor) e.flavor = "Select a flavor";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const ok = addBatch(form);
    if (!ok) {
      toast.error("An active batch already exists for " + form.line);
      return;
    }
    toast.success("Batch Created Successfully", {
      description: `${form.batchNumber} on ${form.line}`,
    });
    setForm(initial);
  };

  const selectClass = (hasError: boolean) =>
    cn(
      "w-full h-10 px-3 rounded-lg bg-muted border text-sm text-foreground outline-none transition-colors appearance-none",
      hasError ? "border-destructive" : "border-border/50 focus:border-primary"
    );

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full h-10 px-3 rounded-lg bg-muted border text-sm text-foreground outline-none transition-colors",
      hasError ? "border-destructive" : "border-border/50 focus:border-primary"
    );

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto animate-fade-in">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
            <ClipboardPlus className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Production Entry</h1>
            <p className="text-sm text-muted-foreground">Create a new production batch</p>
          </div>
        </div>

        <div className="card-industrial space-y-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">SAP SKU Code</label>
              <select value={form.sapSkuCode} onChange={(e) => set("sapSkuCode", e.target.value)} className={selectClass(!!errors.sapSkuCode)}>
                <option value="">Select SKU Code</option>
                {SKU_CODES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.sapSkuCode && <p className="text-xs text-destructive mt-1">{errors.sapSkuCode}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">SAP Order Number</label>
              <input value={form.sapOrderNumber} onChange={(e) => set("sapOrderNumber", e.target.value)} placeholder="e.g. SAP-ORD-001" className={inputClass(!!errors.sapOrderNumber)} />
              {errors.sapOrderNumber && <p className="text-xs text-destructive mt-1">{errors.sapOrderNumber}</p>}
            </div>
          </div>

          {/* Batch */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Batch Number</label>
            <div className="flex gap-2">
              <input value={form.batchNumber} onChange={(e) => set("batchNumber", e.target.value)} placeholder="e.g. BTH-2026-0413" className={cn(inputClass(!!errors.batchNumber), "flex-1")} />
              <Button variant="control" size="default" className="gap-2">
                <Camera className="w-4 h-4" /> OCR
              </Button>
            </div>
            {errors.batchNumber && <p className="text-xs text-destructive mt-1">{errors.batchNumber}</p>}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Production Line</label>
              <select value={form.line} onChange={(e) => set("line", e.target.value)} className={selectClass(!!errors.line)}>
                <option value="">Select Line</option>
                {LINES.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
              {errors.line && <p className="text-xs text-destructive mt-1">{errors.line}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Pack</label>
              <select value={form.pack} onChange={(e) => set("pack", e.target.value)} className={selectClass(!!errors.pack)}>
                <option value="">Select Pack</option>
                {PACKS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              {errors.pack && <p className="text-xs text-destructive mt-1">{errors.pack}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Flavor</label>
              <select value={form.flavor} onChange={(e) => set("flavor", e.target.value)} className={selectClass(!!errors.flavor)}>
                <option value="">Select Flavor</option>
                {FLAVORS.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
              {errors.flavor && <p className="text-xs text-destructive mt-1">{errors.flavor}</p>}
            </div>
          </div>

          {/* Optional */}
          <div className="max-w-xs">
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Cases on Last Pallet <span className="text-muted-foreground/60">(Optional)</span></label>
            <input value={form.casesOnLastPallet} onChange={(e) => set("casesOnLastPallet", e.target.value)} placeholder="e.g. 18" className={inputClass(false)} />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button onClick={handleSubmit} className="gap-2">
              <ClipboardPlus className="w-4 h-4" /> Create Batch
            </Button>
            <Button variant="outline" onClick={() => { setForm(initial); setErrors({}); }} className="gap-2">
              <RotateCcw className="w-4 h-4" /> Reset Form
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default ProductionEntry;
