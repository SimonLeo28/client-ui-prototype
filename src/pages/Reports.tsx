import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/MetricCard";
import { BarChart3, Download, Package, Layers, TrendingUp, CalendarDays } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Cell,
} from "recharts";
import { useState } from "react";
import { toast } from "sonner";

const dailyData = [
  { date: "Apr 7", line1: 320, line2: 280, line3: 410, total: 1010 },
  { date: "Apr 8", line1: 350, line2: 310, line3: 390, total: 1050 },
  { date: "Apr 9", line1: 290, line2: 340, line3: 420, total: 1050 },
  { date: "Apr 10", line1: 380, line2: 290, line3: 380, total: 1050 },
  { date: "Apr 11", line1: 410, line2: 360, line3: 440, total: 1210 },
  { date: "Apr 12", line1: 370, line2: 320, line3: 400, total: 1090 },
  { date: "Apr 13", line1: 340, line2: 300, line3: 0, total: 640 },
];

const efficiencyData = [
  { date: "Apr 7", actual: 85, expected: 95 },
  { date: "Apr 8", actual: 88, expected: 95 },
  { date: "Apr 9", actual: 82, expected: 95 },
  { date: "Apr 10", actual: 91, expected: 95 },
  { date: "Apr 11", actual: 93, expected: 95 },
  { date: "Apr 12", actual: 87, expected: 95 },
  { date: "Apr 13", actual: 78, expected: 95 },
];

const COLORS = {
  line1: "#00E5FF",
  line2: "#4CAF50",
  line3: "#FFC107",
};

const Reports = () => {
  const [dateRange, setDateRange] = useState({ from: "2026-04-07", to: "2026-04-13" });
  const [lineFilter, setLineFilter] = useState("all");

  const selectClass = "h-9 px-3 rounded-lg bg-muted border border-border/50 text-sm text-foreground outline-none focus:border-primary transition-colors appearance-none";

  return (
    <AppLayout>
      <div className="animate-fade-in space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Production Reports</h1>
              <p className="text-sm text-muted-foreground">Analytics and insights</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-muted-foreground" />
              <input type="date" value={dateRange.from} onChange={(e) => setDateRange((d) => ({ ...d, from: e.target.value }))} className={selectClass} />
              <span className="text-muted-foreground text-sm">to</span>
              <input type="date" value={dateRange.to} onChange={(e) => setDateRange((d) => ({ ...d, to: e.target.value }))} className={selectClass} />
            </div>
            <select value={lineFilter} onChange={(e) => setLineFilter(e.target.value)} className={selectClass}>
              <option value="all">All Lines</option>
              <option value="1">Line 1</option>
              <option value="2">Line 2</option>
              <option value="3">Line 3</option>
            </select>
            <Button variant="control" className="gap-2" onClick={() => toast.success("Report exported as PDF")}>
              <Download className="w-4 h-4" /> Export PDF
            </Button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Cases (Week)" value="7,100" icon={Package} accentColor="cyan" subtitle="MTD: 28,400" />
          <MetricCard title="Batches Completed" value="18" icon={Layers} accentColor="green" subtitle="MTD: 72" />
          <MetricCard title="Avg Efficiency" value="86.3%" icon={TrendingUp} accentColor="yellow" subtitle="Target: 95%" />
          <MetricCard title="Top Line" value="Line 3" icon={BarChart3} accentColor="cyan" subtitle="2,440 cases" />
        </div>

        {/* Day-wise Production */}
        <div className="card-industrial">
          <h2 className="text-lg font-semibold text-foreground mb-1">Day-wise Production Report</h2>
          <p className="text-xs text-muted-foreground mb-4">Line-wise daily output (cases)</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(218 25% 18%)" />
                <XAxis dataKey="date" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1A2332", border: "1px solid hsl(218 25% 18%)", borderRadius: 8, color: "#E5E7EB" }}
                />
                <Legend />
                <Bar dataKey="line1" name="Line 1" fill={COLORS.line1} radius={[4, 4, 0, 0]} />
                <Bar dataKey="line2" name="Line 2" fill={COLORS.line2} radius={[4, 4, 0, 0]} />
                <Bar dataKey="line3" name="Line 3" fill={COLORS.line3} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mechanical Efficiency */}
        <div className="card-industrial">
          <h2 className="text-lg font-semibold text-foreground mb-1">Mechanical Efficiency Report</h2>
          <p className="text-xs text-muted-foreground mb-4">Actual vs Expected production (%)</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(218 25% 18%)" />
                <XAxis dataKey="date" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                <YAxis domain={[70, 100]} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1A2332", border: "1px solid hsl(218 25% 18%)", borderRadius: 8, color: "#E5E7EB" }}
                />
                <Legend />
                <Line type="monotone" dataKey="actual" name="Actual %" stroke="#00E5FF" strokeWidth={2} dot={{ fill: "#00E5FF", r: 4 }} />
                <Line type="monotone" dataKey="expected" name="Expected %" stroke="#4CAF50" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Reports;
