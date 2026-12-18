/**
 * K-420 izometrik CAD/blueprint çizimi — saf SVG, harici .glb yok.
 * Gerçek 3D model hazır olduğunda bu bileşen @google/model-viewer ile değiştirilecek;
 * PIN_ANCHORS (birim koordinat) model-viewer hotspot'larına taşınabilir.
 *
 * Koordinatlar: x → sağ-aşağı, y → sol-aşağı, z → yukarı (birim ≈ 250 mm).
 * Görünür yüzler: üst (z max), x max (sağ ön), y max (sol ön).
 */

import type { PartId } from "./data";

export const VB_W = 340;
export const VB_H = 310;

const S = 28; // px / birim
const OX = 104;
const OY = 120;
const C = 0.8660254;

type V3 = [number, number, number];

function P([x, y, z]: V3): [number, number] {
  return [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z * S];
}

const f = (n: number) => Math.round(n * 10) / 10;
const pts = (vs: V3[]) => vs.map((v) => P(v).map(f).join(",")).join(" ");
const line = (a: V3, b: V3) => {
  const [x1, y1] = P(a);
  const [x2, y2] = P(b);
  return { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) };
};

/** Çember noktaları: düzlem eksenine göre. */
function circle(center: V3, r: number, plane: "xy" | "yz" | "xz", n = 28): V3[] {
  const [cx, cy, cz] = center;
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const a = r * Math.cos(t);
    const b = r * Math.sin(t);
    if (plane === "xy") return [cx + a, cy + b, cz];
    if (plane === "yz") return [cx, cy + a, cz + b];
    return [cx + a, cy, cz + b];
  });
}

const FILL = { top: "#1B2534", left: "#141D2A", right: "#0F1722", glass: "#0E1A27" };
const STROKE = "rgba(255,255,255,0.62)";
const FAINT = "rgba(255,255,255,0.28)";
const ACCENT_LINE = "#6B95E0"; // koyu zeminde çizgi/vurgu

function Box({
  a,
  b,
  stroke = STROKE,
}: {
  a: V3;
  b: V3;
  stroke?: string;
}) {
  const [x0, y0, z0] = a;
  const [x1, y1, z1] = b;
  return (
    <g stroke={stroke} strokeWidth={0.8} strokeLinejoin="round">
      <polygon fill={FILL.right} points={pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])} />
      <polygon fill={FILL.left} points={pts([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon fill={FILL.top} points={pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
    </g>
  );
}

function VCylinder({ c, r, z0, z1, stroke = STROKE }: { c: [number, number]; r: number; z0: number; z1: number; stroke?: string }) {
  const [cx, cy] = c;
  // Ekran x'i (x - y) ile orantılı → silüet t = -π/4 ve 3π/4
  const k = r * Math.SQRT1_2;
  const right: [number, number] = [cx + k, cy - k];
  const left: [number, number] = [cx - k, cy + k];
  return (
    <g stroke={stroke} strokeWidth={0.8}>
      <polygon fill={FILL.right} points={pts(circle([cx, cy, z0], r, "xy"))} />
      <polygon
        fill={FILL.right}
        stroke="none"
        points={pts([
          [right[0], right[1], z0],
          [right[0], right[1], z1],
          [left[0], left[1], z1],
          [left[0], left[1], z0],
        ])}
      />
      <line {...line([right[0], right[1], z0], [right[0], right[1], z1])} />
      <line {...line([left[0], left[1], z0], [left[0], left[1], z1])} />
      <polygon fill={FILL.top} points={pts(circle([cx, cy, z1], r, "xy"))} />
    </g>
  );
}

const PIN_ANCHORS: Record<PartId, V3> = {
  sensor: [2.85, 1.5, 4.55],
  panel: [1.08, 3.8, 3.25],
  servo: [6.4, 1.5, 1.0],
};

const PIN_ORDER: PartId[] = ["sensor", "panel", "servo"];

export function MachineSvg({
  active,
  onSelect,
  labels,
}: {
  active: PartId | null;
  onSelect: (id: PartId) => void;
  labels: Record<PartId, { no: string; name: string }>;
}) {
  const st = (id: PartId) => (active === id ? ACCENT_LINE : STROKE);

  // Zemin ızgarası
  const grid: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let x = -1; x <= 11; x++) grid.push(line([x, -1, 0], [x, 5, 0]));
  for (let y = -1; y <= 5; y++) grid.push(line([-1, y, 0], [11, y, 0]));

  // Konveyör merdaneleri
  const rollers = Array.from({ length: 9 }, (_, i) => line([5.3 + i * 0.5, 0.8, 2.35], [5.3 + i * 0.5, 2.2, 2.35]));

  // Motor soğutma kanatçıkları
  const fins = Array.from({ length: 6 }, (_, i) => line([5.1, 1.1 + i * 0.16, 1.5], [6.3, 1.1 + i * 0.16, 1.5]));

  // Kabin havalandırma yarıkları (x = 5 yüzü)
  const vents = Array.from({ length: 5 }, (_, i) => line([5, 0.35, 0.4 + i * 0.12], [5, 0.95, 0.4 + i * 0.12]));

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="size-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="K-420 Otomatik Paketleme Makinesi izometrik teknik çizimi"
      fill="none"
    >
      {/* zemin */}
      <g stroke="rgba(255,255,255,0.06)" strokeWidth={0.6}>
        {grid.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>
      <polygon
        points={pts([[-0.2, -0.2, 0], [9.7, -0.2, 0], [9.7, 4.2, 0], [-0.2, 4.2, 0]])}
        stroke="rgba(255,255,255,0.14)"
        strokeDasharray="3 3"
        strokeWidth={0.7}
      />

      {/* kabin */}
      <Box a={[0, 0, 0]} b={[5, 3, 2.6]} />
      <g stroke={FAINT} strokeWidth={0.7}>
        <polygon points={pts([[0.3, 3, 0.3], [2.4, 3, 0.3], [2.4, 3, 2.3], [0.3, 3, 2.3]])} />
        <polygon points={pts([[2.6, 3, 0.3], [4.7, 3, 0.3], [4.7, 3, 2.3], [2.6, 3, 2.3]])} />
        <line {...line([2.15, 3, 1.1], [2.15, 3, 1.5])} />
        <line {...line([2.85, 3, 1.1], [2.85, 3, 1.5])} />
        {vents.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>

      {/* kapak (hood) + cam */}
      <Box a={[0.4, 0.4, 2.6]} b={[3.6, 2.6, 4.0]} />
      <polygon
        fill={FILL.glass}
        stroke={FAINT}
        strokeWidth={0.7}
        points={pts([[0.75, 2.6, 2.85], [3.25, 2.6, 2.85], [3.25, 2.6, 3.75], [0.75, 2.6, 3.75]])}
      />
      <g stroke="rgba(255,255,255,0.12)" strokeWidth={0.7}>
        <line {...line([1.0, 2.6, 2.95], [1.6, 2.6, 3.65])} />
        <line {...line([1.35, 2.6, 2.95], [1.95, 2.6, 3.65])} />
      </g>

      {/* pnömatik silindir */}
      <VCylinder c={[1.6, 1.5]} r={0.38} z0={4.0} z1={4.95} />
      <VCylinder c={[1.6, 1.5]} r={0.12} z0={4.95} z1={5.25} />

      {/* basınç sensörü + hava hattı */}
      <path
        d={`M${P([2.55, 1.5, 4.3]).map(f).join(",")} Q${P([2.2, 1.5, 4.7]).map(f).join(",")} ${P([1.98, 1.5, 4.6]).map(f).join(",")}`}
        stroke={st("sensor")}
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <Box a={[2.55, 1.25, 4.0]} b={[3.15, 1.75, 4.5]} stroke={st("sensor")} />
      <polygon
        points={pts(circle([2.85, 1.5, 4.5], 0.14, "xy", 16))}
        fill={active === "sensor" ? ACCENT_LINE : "#2A3646"}
        stroke={st("sensor")}
        strokeWidth={0.7}
      />

      {/* servo motor */}
      <Box a={[5, 1.0, 0.5]} b={[6.4, 2.0, 1.5]} stroke={st("servo")} />
      <g stroke={active === "servo" ? ACCENT_LINE : FAINT} strokeWidth={0.6}>
        {fins.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>
      <polygon points={pts(circle([6.4, 1.5, 1.0], 0.36, "yz"))} fill={FILL.right} stroke={st("servo")} strokeWidth={0.8} />
      <polygon points={pts(circle([6.4, 1.5, 1.0], 0.12, "yz", 16))} fill="#2A3646" stroke={st("servo")} strokeWidth={0.7} />

      {/* konveyör */}
      <Box a={[9.05, 0.85, 0]} b={[9.25, 1.05, 2.0]} />
      <Box a={[9.05, 1.95, 0]} b={[9.25, 2.15, 2.0]} />
      <Box a={[5, 0.8, 2.0]} b={[9.5, 2.2, 2.35]} />
      <g stroke={FAINT} strokeWidth={0.6}>
        {rollers.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>

      {/* paketler */}
      <Box a={[6.1, 1.05, 2.35]} b={[7.0, 1.95, 2.95]} />
      <Box a={[7.7, 1.05, 2.35]} b={[8.6, 1.95, 2.95]} />
      <g stroke={FAINT} strokeWidth={0.6}>
        <line {...line([6.55, 1.05, 2.95], [6.55, 1.95, 2.95])} />
        <line {...line([8.15, 1.05, 2.95], [8.15, 1.95, 2.95])} />
      </g>

      {/* kontrol paneli */}
      <Box a={[1.05, 3.45, 0]} b={[1.35, 3.75, 2.6]} stroke={st("panel")} />
      <Box a={[0.4, 3.4, 2.6]} b={[2.0, 3.8, 3.9]} stroke={st("panel")} />
      <polygon
        fill={FILL.glass}
        stroke={st("panel")}
        strokeWidth={0.7}
        points={pts([[0.55, 3.8, 2.8], [1.6, 3.8, 2.8], [1.6, 3.8, 3.7], [0.55, 3.8, 3.7]])}
      />
      <polygon points={pts(circle([1.8, 3.8, 3.35], 0.11, "xz", 16))} fill="#DC2626" stroke="none" />

      {/* yükseklik ölçüsü */}
      <g stroke={FAINT} strokeWidth={0.6}>
        <line {...line([9.9, 2.2, 0], [9.9, 2.2, 2.35])} />
        <line {...line([9.75, 2.2, 0], [10.05, 2.2, 0])} />
        <line {...line([9.75, 2.2, 2.35], [10.05, 2.2, 2.35])} />
      </g>
      <text
        x={f(P([9.9, 2.2, 1.18])[0] + 6)}
        y={f(P([9.9, 2.2, 1.18])[1])}
        fill="rgba(255,255,255,0.5)"
        fontFamily="var(--font-mono)"
        fontSize={7.5}
        letterSpacing={0.4}
      >
        850
      </text>
      {/* sinyal pinleri — SVG içinde: ölçek ne olursa olsun çizime kilitli */}
      {PIN_ORDER.map((id) => {
        const [x, y] = P(PIN_ANCHORS[id]).map(f);
        const isActive = active === id;
        const { no, name } = labels[id];
        return (
          <g
            key={id}
            role="button"
            tabIndex={0}
            aria-label={`${no} ${name}`}
            aria-pressed={isActive}
            onClick={() => onSelect(id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(id);
              }
            }}
            className="group cursor-pointer outline-none"
          >
            {!isActive && (
              <circle cx={x} cy={y} r={11} stroke={ACCENT_LINE} strokeWidth={1} className="animate-pin-pulse [transform-box:fill-box] [transform-origin:center]" />
            )}
            <circle cx={x} cy={y} r={20} fill="transparent" />
            <circle
              cx={x}
              cy={y}
              r={9.5}
              stroke={ACCENT_LINE}
              strokeWidth={1}
              className={isActive ? "fill-accent" : "fill-ink transition-colors duration-200 group-hover:fill-accent group-focus-visible:fill-accent"}
            />
            <text
              x={x}
              y={y + 2.6}
              textAnchor="middle"
              fill="#fff"
              fontFamily="var(--font-mono)"
              fontSize={7.5}
              fontWeight={600}
            >
              {no}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
