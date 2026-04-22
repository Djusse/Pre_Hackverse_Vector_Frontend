import { LucideIcon } from "lucide-react";

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel
}: {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
}) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-slate-400 font-medium text-sm">{title}</h3>
        <div className="bg-slate-700/50 p-2 rounded-lg">
          <Icon className="h-5 w-5 text-indigo-400" />
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-slate-100 mb-2">{value}</h2>
        {trend && (
          <p className="text-sm font-medium flex items-center gap-1">
            {trend === "up" && <span className="text-emerald-400">+ {trendLabel}</span>}
            {trend === "down" && <span className="text-rose-400">- {trendLabel}</span>}
            {trend === "neutral" && <span className="text-slate-500">{trendLabel}</span>}
          </p>
        )}
      </div>
    </div>
  );
}
