// Illustrated facade seen from the street: two brick wings and a curved central bay.
// The caption text follows the same roofline the building is drawn from.
const CX = 800, RX = 270, RY = 150, ROOF = 250;
const arc = (y, dir = 1) => (dir === 1
  ? `${CX - RX} ${y} A${RX} ${RY} 0 0 1 ${CX + RX} ${y}`
  : `${CX + RX} ${y} A${RX} ${RY} 0 0 0 ${CX - RX} ${y}`);
const band = (top, height) => `M${arc(top)} L${arc(top + height, -1)} Z`;
const at = (deg, y) => { const a = (deg * Math.PI) / 180; return [CX + RX * Math.cos(a), y - RY * Math.sin(a)]; };
const pane = (from, to, top, height) => {
  const [x1, y1] = at(from, top); const [x2, y2] = at(to, top);
  return `M${x1} ${y1} A${RX} ${RY} 0 0 0 ${x2} ${y2} V${y2 + height} A${RX} ${RY} 0 0 1 ${x1} ${y1 + height} Z`;
};
const BAYS = [[14, 38], [42, 66], [70, 110], [114, 138], [142, 166]];
const FLOORS = [300, 440];

const WingWindow = ({ x, y, w, h }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill="#8A5A3C" />
    <path d={`M${x - 14} ${y - 14}h${w + 28}l-14 14h${-w}z`} fill="#5C3524" />
    <rect x={x} y={y} width={w} height={h} fill="#2A1A14" />
    {[0, 1].map((c) => [0, 1].map((r) => (
      <g key={`${c}${r}`}>
        <rect x={x + 7 + c * (w / 2)} y={y + 7 + r * (h / 2)} width={w / 2 - 12} height={h / 2 - 12} fill="url(#glass)" />
        <path d={`M${x + 7 + c * (w / 2)} ${y + 7 + r * (h / 2) + (h / 2 - 12) * 0.75}l${(w / 2 - 12) * 0.6} ${-(h / 2 - 12) * 0.75}h${(w / 2 - 12) * 0.22}l${-(w / 2 - 12) * 0.82} ${(h / 2 - 12)}v${-(h / 2 - 12) * 0.25}z`} fill="#CFE6D8" opacity=".13" />
      </g>
    )))}
    <rect x={x - 24} y={y + h + 14} width={w + 48} height="14" fill="#F3EFC4" />
    <rect x={x - 24} y={y + h + 28} width={w + 48} height="6" fill="#6E7446" opacity=".55" />
  </g>
);

const Building = ({ text }) => {
  const line = text.repeat(6);
  return (
    <svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9E6B4" /><stop offset=".6" stopColor="#CDD293" /><stop offset="1" stopColor="#AEB97A" /></linearGradient>
        <linearGradient id="round" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0F2530" stopOpacity=".5" /><stop offset=".22" stopColor="#0F2530" stopOpacity=".08" /><stop offset=".45" stopColor="#FFFFE0" stopOpacity=".22" /><stop offset=".78" stopColor="#0F2530" stopOpacity=".08" /><stop offset="1" stopColor="#0F2530" stopOpacity=".5" /></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E2A38" /><stop offset="1" stopColor="#3F7280" /></linearGradient>
        <pattern id="brick" width="36" height="20" patternUnits="userSpaceOnUse"><path d="M0 .5H36M0 10.5H36M9 0V10M27 10V20" stroke="#8D7A4C" strokeWidth="1.1" opacity=".5" fill="none" /></pattern>
        <path id="roofline" d={`M-900 ${ROOF - 24} H440 C560 ${ROOF - 24} 560 ${ROOF - RY - 30} ${CX} ${ROOF - RY - 30} S1040 ${ROOF - 24} 1160 ${ROOF - 24} H2500`} />
      </defs>

      <rect y={ROOF} width="1600" height="520" fill="url(#wall)" />
      <rect y={ROOF + 48} width="1600" height="480" fill="url(#brick)" />
      <g>
        <rect y={ROOF - 4} width="1600" height="16" fill="#FBF8D3" /><rect y={ROOF + 12} width="1600" height="7" fill="#7A4A33" />
        <rect y={ROOF + 19} width="1600" height="20" fill="#EFECBF" /><rect y={ROOF + 39} width="1600" height="8" fill="#6E7446" opacity=".6" />
      </g>
      <WingWindow x={60} y={340} w={330} h={220} />
      <WingWindow x={1210} y={340} w={330} h={220} />

      <path d={`M${arc(ROOF)} V770 H${CX - RX} Z`} fill="url(#wall)" />
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${arc(ROOF + 40 + i * 20)}`} fill="none" stroke="#8D7A4C" strokeWidth="1.1" opacity=".45" />)}
      {FLOORS.map((y) => (
        <g key={y}>
          <path d={band(y - 8, 96)} fill="#5C3524" />
          {BAYS.map(([a, b]) => <path key={a} d={pane(a, b, y, 78)} fill="url(#glass)" stroke="#2A1A14" strokeWidth="6" />)}
          {[26, 54, 90, 126, 154].map((a) => { const [x, py] = at(a, y); return <path key={a} d={`M${x} ${py}v78`} stroke="#2A1A14" strokeWidth="4" />; })}
          <path d={band(y + 86, 14)} fill="#FBF8D3" /><path d={band(y + 100, 6)} fill="#7A4A33" opacity=".7" />
        </g>
      ))}
      <path d={band(ROOF - 4, 16)} fill="#FBF8D3" /><path d={band(ROOF + 12, 6)} fill="#7A4A33" /><path d={band(ROOF + 18, 20)} fill="#EFECBF" />
      <path d={`M${arc(ROOF - 4)} V770 H${CX - RX} Z`} fill="url(#round)" />

      <text fill="rgb(var(--white))" opacity=".72" fontSize="17" letterSpacing="2.4" style={{ fontFamily: 'var(--font-sans)', textTransform: 'uppercase' }}>
        <textPath href="#roofline" startOffset="900">{line}</textPath>
      </text>
    </svg>
  );
};
export default Building;
