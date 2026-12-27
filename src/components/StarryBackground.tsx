interface StarPoint {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  tint?: string;
  twinkle?: 'a' | 'b' | 'c';
}

const STARS: StarPoint[] = [
  { cx: 56, cy: 62, r: 1.15, opacity: 0.6, twinkle: 'a' },
  { cx: 142, cy: 138, r: 0.75, opacity: 0.32 },
  { cx: 228, cy: 48, r: 1.3, opacity: 0.7, tint: '#BFD9FF', twinkle: 'b' },
  { cx: 312, cy: 190, r: 0.8, opacity: 0.28 },
  { cx: 398, cy: 86, r: 1.0, opacity: 0.5 },
  { cx: 492, cy: 42, r: 1.4, opacity: 0.65, tint: '#D4E6FF', twinkle: 'c' },
  { cx: 586, cy: 156, r: 0.7, opacity: 0.3 },
  { cx: 684, cy: 70, r: 1.15, opacity: 0.54, twinkle: 'a' },
  { cx: 778, cy: 128, r: 0.85, opacity: 0.36 },
  { cx: 874, cy: 52, r: 1.25, opacity: 0.62, tint: '#BFD9FF', twinkle: 'b' },
  { cx: 966, cy: 172, r: 0.75, opacity: 0.3 },
  { cx: 1058, cy: 78, r: 1.3, opacity: 0.66, twinkle: 'c' },
  { cx: 1154, cy: 140, r: 0.85, opacity: 0.34 },
  { cx: 1252, cy: 56, r: 1.15, opacity: 0.54, twinkle: 'a' },
  { cx: 1362, cy: 122, r: 0.95, opacity: 0.44 },
  { cx: 88, cy: 288, r: 0.85, opacity: 0.32 },
  { cx: 192, cy: 362, r: 1.25, opacity: 0.56, tint: '#D4E6FF', twinkle: 'c' },
  { cx: 284, cy: 244, r: 0.7, opacity: 0.24 },
  { cx: 356, cy: 318, r: 0.8, opacity: 0.28 },
  { cx: 468, cy: 262, r: 1.05, opacity: 0.44 },
  { cx: 578, cy: 336, r: 0.75, opacity: 0.25 },
  { cx: 686, cy: 282, r: 1.2, opacity: 0.5, twinkle: 'b' },
  { cx: 816, cy: 350, r: 0.85, opacity: 0.3 },
  { cx: 938, cy: 268, r: 1.3, opacity: 0.58, tint: '#BFD9FF', twinkle: 'a' },
  { cx: 1092, cy: 326, r: 0.8, opacity: 0.3 },
  { cx: 1212, cy: 256, r: 1.1, opacity: 0.48 },
  { cx: 1336, cy: 342, r: 1.2, opacity: 0.54, twinkle: 'b' },
  { cx: 52, cy: 486, r: 1.0, opacity: 0.4 },
  { cx: 170, cy: 558, r: 0.8, opacity: 0.26 },
  { cx: 290, cy: 468, r: 1.25, opacity: 0.54, twinkle: 'a' },
  { cx: 432, cy: 532, r: 0.85, opacity: 0.3 },
  { cx: 556, cy: 462, r: 0.95, opacity: 0.38 },
  { cx: 672, cy: 576, r: 0.8, opacity: 0.26 },
  { cx: 792, cy: 488, r: 1.15, opacity: 0.48, twinkle: 'c' },
  { cx: 910, cy: 550, r: 0.85, opacity: 0.28 },
  { cx: 1038, cy: 466, r: 1.2, opacity: 0.5, tint: '#D4E6FF', twinkle: 'b' },
  { cx: 1172, cy: 530, r: 0.8, opacity: 0.28 },
  { cx: 1290, cy: 476, r: 1.05, opacity: 0.42 },
  { cx: 1390, cy: 566, r: 0.85, opacity: 0.34 },
  { cx: 106, cy: 712, r: 1.15, opacity: 0.46, twinkle: 'b' },
  { cx: 228, cy: 808, r: 0.8, opacity: 0.28 },
  { cx: 362, cy: 690, r: 0.95, opacity: 0.36 },
  { cx: 490, cy: 780, r: 1.2, opacity: 0.48, twinkle: 'a' },
  { cx: 626, cy: 718, r: 0.8, opacity: 0.26 },
  { cx: 752, cy: 816, r: 1.05, opacity: 0.38 },
  { cx: 878, cy: 702, r: 1.15, opacity: 0.46, twinkle: 'c' },
  { cx: 1012, cy: 788, r: 0.85, opacity: 0.3 },
  { cx: 1140, cy: 706, r: 1.1, opacity: 0.44 },
  { cx: 1262, cy: 812, r: 1.2, opacity: 0.5, twinkle: 'a' },
  { cx: 1368, cy: 738, r: 0.8, opacity: 0.3 },
  { cx: 148, cy: 410, r: 0.7, opacity: 0.22 },
  { cx: 386, cy: 412, r: 0.75, opacity: 0.24 },
  { cx: 744, cy: 214, r: 0.75, opacity: 0.26 },
  { cx: 1018, cy: 212, r: 0.8, opacity: 0.28 },
  { cx: 262, cy: 620, r: 0.75, opacity: 0.24 },
  { cx: 1118, cy: 628, r: 0.8, opacity: 0.26 },
  { cx: 524, cy: 632, r: 0.7, opacity: 0.22 },
  { cx: 844, cy: 626, r: 0.75, opacity: 0.24 },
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
            fill={star.tint ?? '#E6F0FF'}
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
