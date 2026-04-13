import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  accentColor?: "cyan" | "green" | "yellow" | "red";
}

const accentMap = {
  cyan: "text-primary bg-primary/10 border-primary/20",
  green: "text-success bg-success/10 border-success/20",
  yellow: "text-warning bg-warning/10 border-warning/20",
  red: "text-destructive bg-destructive/10 border-destructive/20",
};

export const MetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accentColor = "cyan",
}: MetricCardProps) => {
  return (
    <div className="card-industrial group hover:scale-[1.02] transition-transform duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        <div className={cn("p-2.5 rounded-lg border", accentMap[accentColor])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
