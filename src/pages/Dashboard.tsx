import { AppLayout } from "@/components/AppLayout";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { useProduction } from "@/context/ProductionContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Package,
  Zap,
  Timer,
  ClipboardPlus,
  Gauge,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const quickData = [
  { name: "L1", cases: 320 },
  { name: "L2", cases: 280 },
  { name: "L3", cases: 410 },
  { name: "L4", cases: 0 },
  { name: "L5", cases: 0 },
  { name: "L6", cases: 0 },
  { name: "L7", cases: 0 },
];

const Dashboard = () => {
  const { batches } = useProduction();
  const navigate = useNavigate();
  const running = batches.filter((b) => b.status === "Running").length;
  const totalPallets = batches.reduce((s, b) => s + b.palletCount, 0);

  return (
    <AppLayout>
      <div className="animate-fade-in space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Saatvik Solutions — Production Overview</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Batches" value={batches.length} icon={Package} accentColor="cyan" />
          <MetricCard title="Running Now" value={running} icon={Zap} accentColor="green" />
          <MetricCard title="Total Pallets" value={totalPallets} icon={Package} accentColor="yellow" />
          <MetricCard title="Avg Rate" value={`${Math.round(batches.filter(b => b.productionRate > 0).reduce((s, b) => s + b.productionRate, 0) / Math.max(batches.filter(b => b.productionRate > 0).length, 1))} c/h`} icon={Timer} accentColor="cyan" />
        </div>

        {/* Quick nav + chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Quick nav */}
          <div className="card-industrial space-y-3">
            <h2 className="text-sm font-semibold text-foreground">Quick Navigation</h2>
            {[
              { label: "Production Entry", icon: ClipboardPlus, path: "/production-entry" },
              { label: "Control Panel", icon: Gauge, path: "/control-panel" },
              { label: "Reports", icon: BarChart3, path: "/reports" },
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors group"
              >
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <item.icon className="w-4 h-4 text-primary" />
                  {item.label}
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>

          {/* Line output chart */}
          <div className="card-industrial lg:col-span-2">
            <h2 className="text-sm font-semibold text-foreground mb-4">Today's Output by Line</h2>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quickData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(218 25% 18%)" />
                  <XAxis dataKey="name" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <Tooltip contentStyle={{ backgroundColor: "#1A2332", border: "1px solid hsl(218 25% 18%)", borderRadius: 8, color: "#E5E7EB" }} />
                  <Bar dataKey="cases" name="Cases" fill="#00E5FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent batches */}
        <div className="card-industrial">
          <h2 className="text-sm font-semibold text-foreground mb-4">Recent Batches</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-2 text-xs text-muted-foreground font-medium">Batch</th>
                  <th className="text-left py-2 text-xs text-muted-foreground font-medium">SKU</th>
                  <th className="text-left py-2 text-xs text-muted-foreground font-medium">Line</th>
                  <th className="text-left py-2 text-xs text-muted-foreground font-medium">Status</th>
                  <th className="text-right py-2 text-xs text-muted-foreground font-medium">Pallets</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                    <td className="py-2.5 font-medium text-foreground">{b.batchNumber}</td>
                    <td className="py-2.5 text-muted-foreground">{b.sapSkuCode}</td>
                    <td className="py-2.5 text-muted-foreground">{b.line}</td>
                    <td className="py-2.5"><StatusBadge status={b.status} /></td>
                    <td className="py-2.5 text-right text-foreground">{b.palletCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
