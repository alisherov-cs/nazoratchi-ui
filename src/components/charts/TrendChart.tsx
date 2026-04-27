import { analyticsSeries } from '../../data/mock';

export function TrendChart() {
  const width = 900;
  const height = 300;
  const padding = 28;
  const values = analyticsSeries.map((p) => p.onTime + p.late + p.absent);
  const max = Math.max(...values, 1);
  const stepX = (width - padding * 2) / (analyticsSeries.length - 1);
  const points = analyticsSeries
    .map((point, index) => {
      const total = point.onTime + point.late + point.absent;
      const x = padding + index * stepX;
      const y = height - padding - (total / max) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03] p-4">
      <div className="mb-4 flex items-center justify-between text-sm text-white/55">
        <span>Xodimlar davomat dinamikasi</span>
        <span>So'nggi 20 kun</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-[300px] w-full">
        {Array.from({ length: 5 }).map((_, index) => {
          const y = padding + ((height - padding * 2) / 4) * index;
          return <line key={index} x1={padding} x2={width - padding} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />;
        })}
        <polyline fill="none" stroke="#38bdf8" strokeWidth="3" points={points} strokeLinejoin="round" strokeLinecap="round" />
        {analyticsSeries.map((point, index) => {
          const total = point.onTime + point.late + point.absent;
          const x = padding + index * stepX;
          const y = height - padding - (total / max) * (height - padding * 2);
          return (
            <g key={point.day}>
              <circle cx={x} cy={y} r="4" fill="#38bdf8" />
              {index % 3 === 0 ? <text x={x} y={height - 6} textAnchor="middle" fill="rgba(255,255,255,0.42)" fontSize="11">{point.day}</text> : null}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-white/55">
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-sky-400" /> Kelgan</span>
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-amber-400" /> Kech qolish</span>
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-rose-400" /> Ishga kelmaslik</span>
      </div>
    </div>
  );
}
