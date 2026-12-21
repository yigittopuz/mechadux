/**
 * K-420 CAD/blueprint çizimi — saf SVG, harici .glb yok. Bakış açısı (yaw/pitch)
 * dışarıdan verilir; ziyaretçi sürükleyerek veya ok tuşlarıyla döndürür.
 * Gerçek 3D model hazır olduğunda bu bileşen @google/model-viewer ile değiştirilecek;
 * PIN_ANCHORS (birim koordinat) model-viewer hotspot'larına taşınabilir.
 *
 * Koordinatlar: x → sağ-aşağı, y → sol-aşağı, z → yukarı (birim ≈ 250 mm).
 * Görünür yüzler: üst (z max), x max (sağ ön), y max (sol ön).
 */

import type { PartId } from "./data";

export const VB_W = 340;
export const VB_H = 310;

type V3 = [number, number, number];
type Seg = { x1: number; y1: number; x2: number; y2: number };

/** Varsayılan bakış (izometriğe yakın) ve döndürme sınırları, derece. */
export const VIEW_DEFAULT = { yaw: 45, pitch: 35 } as const;
export const VIEW_LIMITS = { yaw: [12, 78], pitch: [18, 52] } as const;

const K = 30; // px / birim: sınırlar içindeki her açıda makine çerçeveye sığar
const CENTER: V3 = [4.75, 2, 2]; // dönme merkezi: makinenin ortası
const AX = 170;
const AY = 158;
const rad = (d: number) => (d * Math.PI) / 180;
const f = (n: number) => Math.round(n * 10) / 10;

/**
 * Ortografik izdüşüm: düşey eksen etrafında `yaw`, ufka göre `pitch` derece.
 * Sınırlar içinde üst, x+ ve y+ yüzleri her zaman görünür kalır; böylece
 * çizim sırası (ressam algoritması) değişmeden doğru kalır.
 */
function geometry(yaw: number, pitch: number) {
  const cy = Math.cos(rad(yaw));
  const sy = Math.sin(rad(yaw));
  const sp = Math.sin(rad(pitch));
  const cp = Math.cos(rad(pitch));
  const P = ([x, y, z]: V3): [number, number] => {
    const dx = x - CENTER[0];
    const dy = y - CENTER[1];
    const u = dx * cy - dy * sy;
    const w = dx * sy + dy * cy;
    return [AX + u * K, AY + (w * sp - (z - CENTER[2]) * cp) * K];
  };
  const pts = (vs: V3[]) => vs.map((v) => P(v).map(f).join(",")).join(" ");
  const line = (a: V3, b: V3): Seg => {
    const [x1, y1] = P(a);
    const [x2, y2] = P(b);
    return { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) };
  };
  /** Düşey silindirin ekrandaki silüet yönü (xy düzleminde, bakışa dik). */
  const side: [number, number] = [cy, -sy];
  return { P, pts, line, side };
}

type Geo = ReturnType<typeof geometry>;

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
  g,
  a,
  b,
  stroke = STROKE,
}: {
  g: Geo;
  a: V3;
  b: V3;
  stroke?: string;
}) {
  const { pts } = g;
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

function VCylinder({
  g,
  c,
  r,
  z0,
  z1,
  stroke = STROKE,
}: {
  g: Geo;
  c: [number, number];
  r: number;
  z0: number;
  z1: number;
  stroke?: string;
}) {
  const { pts, line } = g;
  const [cx, cy] = c;
  // Silüet: merkezden bakış yönüne dik iki nokta
  const right: [number, number] = [cx + r * g.side[0], cy + r * g.side[1]];
  const left: [number, number] = [cx - r * g.side[0], cy - r * g.side[1]];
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
  title,
  yaw = VIEW_DEFAULT.yaw,
  pitch = VIEW_DEFAULT.pitch,
}: {
  yaw?: number;
  pitch?: number;
  active: PartId | null;
  onSelect: (id: PartId) => void;
  labels: Record<PartId, { no: string; name: string }>;
  title: string;
}) {
  const g = geometry(yaw, pitch);
  const { P, pts, line } = g;
  const st = (id: PartId) => (active === id ? ACCENT_LINE : STROKE);

  // Zemin ızgarası
  const grid: Seg[] = [];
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
      aria-label={title}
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
      <Box g={g} a={[0, 0, 0]} b={[5, 3, 2.6]} />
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
      <Box g={g} a={[0.4, 0.4, 2.6]} b={[3.6, 2.6, 4.0]} />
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
      <VCylinder g={g} c={[1.6, 1.5]} r={0.38} z0={4.0} z1={4.95} />
      <VCylinder g={g} c={[1.6, 1.5]} r={0.12} z0={4.95} z1={5.25} />

      {/* basınç sensörü + hava hattı */}
      <path
        d={`M${P([2.55, 1.5, 4.3]).map(f).join(",")} Q${P([2.2, 1.5, 4.7]).map(f).join(",")} ${P([1.98, 1.5, 4.6]).map(f).join(",")}`}
        stroke={st("sensor")}
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <Box g={g} a={[2.55, 1.25, 4.0]} b={[3.15, 1.75, 4.5]} stroke={st("sensor")} />
      <polygon
        points={pts(circle([2.85, 1.5, 4.5], 0.14, "xy", 16))}
        fill={active === "sensor" ? ACCENT_LINE : "#2A3646"}
        stroke={st("sensor")}
        strokeWidth={0.7}
      />

      {/* servo motor */}
      <Box g={g} a={[5, 1.0, 0.5]} b={[6.4, 2.0, 1.5]} stroke={st("servo")} />
      <g stroke={active === "servo" ? ACCENT_LINE : FAINT} strokeWidth={0.6}>
        {fins.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>
      <polygon points={pts(circle([6.4, 1.5, 1.0], 0.36, "yz"))} fill={FILL.right} stroke={st("servo")} strokeWidth={0.8} />
      <polygon points={pts(circle([6.4, 1.5, 1.0], 0.12, "yz", 16))} fill="#2A3646" stroke={st("servo")} strokeWidth={0.7} />

      {/* konveyör */}
      <Box g={g} a={[9.05, 0.85, 0]} b={[9.25, 1.05, 2.0]} />
      <Box g={g} a={[9.05, 1.95, 0]} b={[9.25, 2.15, 2.0]} />
      <Box g={g} a={[5, 0.8, 2.0]} b={[9.5, 2.2, 2.35]} />
      <g stroke={FAINT} strokeWidth={0.6}>
        {rollers.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>

      {/* paketler */}
      <Box g={g} a={[6.1, 1.05, 2.35]} b={[7.0, 1.95, 2.95]} />
      <Box g={g} a={[7.7, 1.05, 2.35]} b={[8.6, 1.95, 2.95]} />
      <g stroke={FAINT} strokeWidth={0.6}>
        <line {...line([6.55, 1.05, 2.95], [6.55, 1.95, 2.95])} />
        <line {...line([8.15, 1.05, 2.95], [8.15, 1.95, 2.95])} />
      </g>

      {/* kontrol paneli */}
      <Box g={g} a={[1.05, 3.45, 0]} b={[1.35, 3.75, 2.6]} stroke={st("panel")} />
      <Box g={g} a={[0.4, 3.4, 2.6]} b={[2.0, 3.8, 3.9]} stroke={st("panel")} />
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
