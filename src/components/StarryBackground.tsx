interface StarPoint {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  twinkle?: 'a' | 'b' | 'c';
}

const STARS: StarPoint[] = [
  { cx: 74, cy: 68, r: 1.1, opacity: 0.55, twinkle: 'a' },
  { cx: 162, cy: 142, r: 0.85, opacity: 0.35 },
  { cx: 248, cy: 54, r: 1.25, opacity: 0.65, twinkle: 'b' },
  { cx: 318, cy: 196, r: 0.9, opacity: 0.3 },
  { cx: 412, cy: 92, r: 1.0, opacity: 0.48 },
  { cx: 526, cy: 48, r: 1.35, opacity: 0.6, twinkle: 'c' },
  { cx: 615, cy: 164, r: 0.8, opacity: 0.32 },
  { cx: 702, cy: 76, r: 1.15, opacity: 0.52, twinkle: 'a' },
  { cx: 794, cy: 134, r: 0.95, opacity: 0.38 },
  { cx: 886, cy: 58, r: 1.2, opacity: 0.58, twinkle: 'b' },
  { cx: 974, cy: 178, r: 0.85, opacity: 0.34 },
  { cx: 1068, cy: 84, r: 1.3, opacity: 0.62, twinkle: 'c' },
  { cx: 1164, cy: 146, r: 0.9, opacity: 0.36 },
  { cx: 1260, cy: 62, r: 1.1, opacity: 0.5, twinkle: 'a' },
  { cx: 1368, cy: 128, r: 1.0, opacity: 0.44 },
  { cx: 96, cy: 294, r: 0.9, opacity: 0.35 },
  { cx: 198, cy: 368, r: 1.2, opacity: 0.52, twinkle: 'c' },
  { cx: 344, cy: 312, r: 0.85, opacity: 0.28 },
  { cx: 472, cy: 268, r: 1.05, opacity: 0.42 },
  { cx: 584, cy: 342, r: 0.8, opacity: 0.26 },
  { cx: 690, cy: 288, r: 1.15, opacity: 0.46, twinkle: 'b' },
  { cx: 822, cy: 356, r: 0.9, opacity: 0.3 },
  { cx: 944, cy: 274, r: 1.25, opacity: 0.54, twinkle: 'a' },
  { cx: 1098, cy: 332, r: 0.85, opacity: 0.32 },
  { cx: 1218, cy: 262, r: 1.1, opacity: 0.48 },
  { cx: 1342, cy: 348, r: 1.2, opacity: 0.52, twinkle: 'b' },
  { cx: 58, cy: 492, r: 1.05, opacity: 0.4 },
  { cx: 176, cy: 564, r: 0.85, opacity: 0.28 },
  { cx: 296, cy: 474, r: 1.2, opacity: 0.5, twinkle: 'a' },
  { cx: 438, cy: 538, r: 0.9, opacity: 0.32 },
  { cx: 562, cy: 468, r: 1.0, opacity: 0.38 },
  { cx: 678, cy: 582, r: 0.85, opacity: 0.28 },
  { cx: 798, cy: 494, r: 1.15, opacity: 0.46, twinkle: 'c' },
  { cx: 916, cy: 556, r: 0.9, opacity: 0.3 },
  { cx: 1044, cy: 472, r: 1.2, opacity: 0.48, twinkle: 'b' },
  { cx: 1178, cy: 536, r: 0.85, opacity: 0.28 },
  { cx: 1296, cy: 482, r: 1.05, opacity: 0.42 },
  { cx: 1396, cy: 572, r: 0.9, opacity: 0.34 },
  { cx: 112, cy: 718, r: 1.15, opacity: 0.44, twinkle: 'b' },
  { cx: 234, cy: 814, r: 0.85, opacity: 0.28 },
  { cx: 368, cy: 696, r: 1.0, opacity: 0.36 },
  { cx: 496, cy: 786, r: 1.2, opacity: 0.46, twinkle: 'a' },
  { cx: 632, cy: 724, r: 0.85, opacity: 0.26 },
  { cx: 758, cy: 822, r: 1.05, opacity: 0.38 },
  { cx: 884, cy: 708, r: 1.15, opacity: 0.44, twinkle: 'c' },
  { cx: 1018, cy: 794, r: 0.9, opacity: 0.3 },
  { cx: 1146, cy: 712, r: 1.1, opacity: 0.42 },
  { cx: 1268, cy: 818, r: 1.2, opacity: 0.48, twinkle: 'a' },
  { cx: 1374, cy: 744, r: 0.85, opacity: 0.32 },
  { cx: 392, cy: 416, r: 0.75, opacity: 0.25 },
  { cx: 1024, cy: 218, r: 0.8, opacity: 0.28 },
  { cx: 268, cy: 626, r: 0.8, opacity: 0.25 },
  { cx: 1124, cy: 634, r: 0.8, opacity: 0.26 },
];

export function StarryBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {STARS.map((star, index) => (
          <circle
            key={index}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill="#E2EEFF"
            opacity={star.opacity}
            className={
              star.twinkle ? `star-twinkle-${star.twinkle}` : undefined
            }
          />
        ))}
      </svg>
    </div>
  );
}
