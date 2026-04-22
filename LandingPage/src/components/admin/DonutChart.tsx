export default function DonutChart({ 
  data, 
  labels, 
  colors 
}: { 
  data: number[], 
  labels: string[], 
  colors: string[] 
}) {
  const total = data.reduce((a, b) => a + b, 0);
  let currentOffset = 0;

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <svg viewBox="0 0 100 100" className="w-48 h-48 transform -rotate-90">
        {data.map((value, i) => {
          const percentage = (value / total) * 100;
          const dasharray = `${percentage} 100`;
          const offset = currentOffset;
          currentOffset += percentage;

          return (
            <circle
              key={i}
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke={colors[i] || "#4F46E5"}
              strokeWidth="20"
              strokeDasharray={dasharray}
              strokeDashoffset={-offset}
              className="transition-all duration-1000 ease-out hover:opacity-80 cursor-pointer"
            />
          );
        })}
      </svg>
      <div className="mt-8 flex gap-4 text-xs font-medium text-slate-300 flex-wrap justify-center">
        {labels.map((label, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i] || "#4F46E5" }} />
            {label} ({Math.round((data[i] / total) * 100)}%)
          </div>
        ))}
      </div>
    </div>
  );
}
