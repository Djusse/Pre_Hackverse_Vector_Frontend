export default function BarChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  return (
    <div className="w-full h-full flex items-end justify-between gap-1 mt-4">
      {data.map((value, i) => {
        const height = (value / max) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col justify-end group relative h-full">
            <div 
              className="w-full bg-indigo-500 rounded-t-sm group-hover:bg-indigo-400 transition-colors"
              style={{ height: `${height}%` }}
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap transition-opacity z-10">
                {value.toLocaleString()} FCFA
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
