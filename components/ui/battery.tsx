export type BatteryState = "flat" | "testing" | "charged";

const CELLS = [0, 1, 2, 3, 4, 5];

/** A car battery. Its red clamp is off when flat and grips the terminal otherwise. */
export const Battery = ({ state }: { state: BatteryState }) => (
  <svg viewBox="0 0 1090 400" className="battery" data-state={state} aria-hidden>
    <path
      d="M300 30C300 -40 130 -40 130 60V400"
      className="fill-none stroke-navy"
      strokeWidth="16"
    />
    <g className="fill-control">
      <rect x="272" y="104" width="56" height="60" rx="6" />
      <rect x="762" y="104" width="56" height="60" rx="6" />
      <rect x="180" y="150" width="730" height="56" rx="8" />
    </g>
    <path d="M198 206H892V400H198Z" className="fill-navy" />
    <path d="M222 303H262M828 303H868M848 283V323" className="stroke-wall" strokeWidth="10" />
    {CELLS.map((cell) => (
      <g key={cell} transform={`translate(${300 + cell * 84} 252)`}>
        <rect width="64" height="102" rx="6" className="battery-slot" />
        <rect
          width="64"
          height="102"
          rx="6"
          className="battery-charge"
          style={{ "--cell": cell } as React.CSSProperties}
        />
      </g>
    ))}
    <Clamp x={300} className="fill-navy" />
    <g className="battery-clamp">
      <path
        d="M790 30C790 -8 812 -22 850 -22H3200"
        className="fill-none stroke-stripe"
        strokeWidth="16"
      />
      <Clamp x={790} className="fill-stripe" />
    </g>
  </svg>
);

const Clamp = ({ x, className }: { x: number; className: string }) => (
  <g transform={`translate(${x} 0)`} className={className}>
    <path d="M-16 24H16L22 74L46 142H20L8 92H-8L-20 142H-46L-22 74Z" />
    <circle cy="74" r="8" className="fill-wall" />
  </g>
);
