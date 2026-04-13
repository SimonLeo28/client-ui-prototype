import { createContext, useContext, useState, ReactNode } from "react";

export interface Batch {
  id: string;
  batchNumber: string;
  sapSkuCode: string;
  sapOrderNumber: string;
  line: string;
  pack: string;
  flavor: string;
  casesOnLastPallet: string;
  status: "Initial Entry" | "Ready" | "Running" | "Paused" | "Completed";
  createdAt: Date;
  startTime?: Date;
  palletCount: number;
  productionRate: number;
  runningDuration: number;
}

interface ProductionContextType {
  batches: Batch[];
  addBatch: (batch: Omit<Batch, "id" | "status" | "createdAt" | "palletCount" | "productionRate" | "runningDuration">) => boolean;
  updateBatchStatus: (id: string, status: Batch["status"]) => void;
  getActiveBatchForLine: (line: string) => Batch | undefined;
}

const ProductionContext = createContext<ProductionContextType | null>(null);

export const useProduction = () => {
  const ctx = useContext(ProductionContext);
  if (!ctx) throw new Error("useProduction must be used within ProductionProvider");
  return ctx;
};

export const ProductionProvider = ({ children }: { children: ReactNode }) => {
  const [batches, setBatches] = useState<Batch[]>([
    {
      id: "1",
      batchNumber: "BTH-2026-0412",
      sapSkuCode: "SKU-7890",
      sapOrderNumber: "SAP-ORD-001",
      line: "Line 1",
      pack: "12-Pack",
      flavor: "Original",
      casesOnLastPallet: "",
      status: "Running",
      createdAt: new Date(Date.now() - 3600000 * 2),
      startTime: new Date(Date.now() - 3600000),
      palletCount: 47,
      productionRate: 320,
      runningDuration: 3600,
    },
    {
      id: "2",
      batchNumber: "BTH-2026-0413",
      sapSkuCode: "SKU-4521",
      sapOrderNumber: "SAP-ORD-002",
      line: "Line 3",
      pack: "6-Pack",
      flavor: "Mango",
      casesOnLastPallet: "18",
      status: "Paused",
      createdAt: new Date(Date.now() - 3600000 * 5),
      startTime: new Date(Date.now() - 3600000 * 4),
      palletCount: 23,
      productionRate: 185,
      runningDuration: 7200,
    },
    {
      id: "3",
      batchNumber: "BTH-2026-0410",
      sapSkuCode: "SKU-1234",
      sapOrderNumber: "SAP-ORD-003",
      line: "Line 2",
      pack: "24-Pack",
      flavor: "Lemon",
      casesOnLastPallet: "12",
      status: "Completed",
      createdAt: new Date(Date.now() - 86400000),
      startTime: new Date(Date.now() - 86400000 + 3600000),
      palletCount: 96,
      productionRate: 410,
      runningDuration: 28800,
    },
  ]);

  const addBatch = (batch: Omit<Batch, "id" | "status" | "createdAt" | "palletCount" | "productionRate" | "runningDuration">) => {
    const existing = batches.find(
      (b) => b.line === batch.line && !["Completed"].includes(b.status)
    );
    if (existing) return false;
    setBatches((prev) => [
      ...prev,
      {
        ...batch,
        id: crypto.randomUUID(),
        status: "Initial Entry",
        createdAt: new Date(),
        palletCount: 0,
        productionRate: 0,
        runningDuration: 0,
      },
    ]);
    return true;
  };

  const updateBatchStatus = (id: string, status: Batch["status"]) => {
    setBatches((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              startTime: status === "Running" && !b.startTime ? new Date() : b.startTime,
            }
          : b
      )
    );
  };

  const getActiveBatchForLine = (line: string) =>
    batches.find((b) => b.line === line && !["Completed"].includes(b.status));

  return (
    <ProductionContext.Provider value={{ batches, addBatch, updateBatchStatus, getActiveBatchForLine }}>
      {children}
    </ProductionContext.Provider>
  );
};
