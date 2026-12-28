import styles from "./courtyard-plan.module.css";

type Doorway = readonly [x: number, y: number, width: number, height: number];

interface Plan {
  description: string;
  outline: Doorway;
  walls: string;
  doorways: readonly Doorway[];
  labels: readonly { text: string; x: number; y: number }[];
}

const CORRIDOR_ROOM_TOPS = [20, 64, 108, 152, 196];

const PLANS = {
  compound: {
    description: "Plan of rooms around an open court",
    outline: [20, 20, 280, 220],
    walls:
      "M90 80H230V180H90ZM90 20V80M160 20V80M230 20V80M90 180V240M230 180V240M20 80H90M20 130H90M20 180H90M230 80H300M230 130H300M230 180H300",
    doorways: [
      [114, 78, 22, 4],
      [184, 78, 22, 4],
      [88, 95, 4, 22],
      [88, 143, 4, 22],
      [228, 95, 4, 22],
      [228, 143, 4, 22],
      [140, 178, 40, 4],
      [140, 238, 40, 4],
    ],
    labels: [{ text: "Court", x: 160, y: 136 }],
  },
  hall: {
    description: "Plan of rooms either side of a wide hall",
    outline: [60, 20, 200, 220],
    walls: "M125 20V240M195 20V240M60 93H125M60 167H125M195 93H260M195 167H260",
    doorways: [
      [123, 45, 4, 22],
      [123, 119, 4, 22],
      [123, 193, 4, 22],
      [193, 45, 4, 22],
      [193, 119, 4, 22],
      [193, 193, 4, 22],
      [143, 238, 34, 4],
      [143, 18, 34, 4],
    ],
    labels: [{ text: "Hall", x: 160, y: 136 }],
  },
  corridor: {
    description: "Plan of ten rooms facing each other across a narrow corridor",
    outline: [50, 20, 220, 220],
    walls: `M145 20V240M175 20V240${CORRIDOR_ROOM_TOPS.slice(1)
      .map((y) => `M50 ${y}H145M175 ${y}H270`)
      .join("")}`,
    doorways: [
      ...CORRIDOR_ROOM_TOPS.flatMap((y): Doorway[] => [
        [143, y + 13, 4, 18],
        [173, y + 13, 4, 18],
      ]),
      [149, 238, 22, 4],
      [149, 18, 22, 4],
    ],
    labels: [
      { text: "Room", x: 97, y: 48 },
      { text: "Room", x: 222, y: 48 },
    ],
  },
} satisfies Record<string, Plan>;

export function CourtyardPlan({ kind }: { kind: keyof typeof PLANS }) {
  const { description, outline, walls, doorways, labels }: Plan = PLANS[kind];
  const [x, y, width, height] = outline;
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={description} className={styles.plan}>
      <rect x={x} y={y} width={width} height={height} className={styles.wall} />
      <path d={walls} className={styles.wall} />
      {doorways.map(([left, top, w, h]) => (
        <rect
          key={`${left}-${top}`}
          x={left}
          y={top}
          width={w}
          height={h}
          className={styles.doorway}
        />
      ))}
      {labels.map((label) => (
        <text key={label.x} x={label.x} y={label.y} className={styles.label}>
          {label.text}
        </text>
      ))}
    </svg>
  );
}
