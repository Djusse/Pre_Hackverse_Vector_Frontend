export default function LineChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  // Calculate points
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - min) / range) * 80 - 10; // 80% height with 10% padding
    return `${x},${y}`;
  }).join(" ");

  const polygonPoints = `0,100 ${points} 100,100`;

  return (
    <div className="w-full h-full relative">
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={polygonPoints} fill="url(#gradient)" />
        <polyline
          points={points}
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {data.map((val, i) => {
          const x = (i / (data.length - 1)) * 100;
          const y = 100 - ((val - min) / range) * 80 - 10;
          return (
            <circle key={i} cx={x} cy={y} r="1.5" fill="#047857" className="hover:r-[3] transition-all cursor-pointer" />
          );
        })}
      </svg>
    </div>
  );
}
