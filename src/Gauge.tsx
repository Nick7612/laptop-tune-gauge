type GaugeProps = {
  min: number
  max: number
  value: number
  label: string
  redZoneAbove: number
  lcdText: string
}

function polar(a: number, r: number): [number, number] {
  const rad = (a * Math.PI) / 180
  return [150 + r * Math.cos(rad), 150 - r * Math.sin(rad)]
}

export default function Gauge({
  min,
  max,
  value,
  label,
  redZoneAbove,
  lcdText,
}: GaugeProps) {
  const span = max - min
  const clamped = Math.min(max, Math.max(min, value))
  const frac = (clamped - min) / span
  const angle = 180 - frac * 180
  const redFrac =
    redZoneAbove > min ? Math.min(1, Math.max(0, (redZoneAbove - min) / span)) : 0
  const redAngle = redZoneAbove > min ? 180 - redFrac * 180 : 180

  const [rx1, ry1] = polar(redAngle, 78)
  const [rx2, ry2] = polar(0, 78)
  const redPath = `M ${rx1} ${ry1} A 78 78 0 0 0 ${rx2} ${ry2}`

  const [nx, ny] = polar(angle, 62)
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10
    const ta = 180 - t * 180
    const [x1, y1] = polar(ta, 68)
    const [x2, y2] = polar(ta, 80)
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="gaugeTick" />
  })

  const [lx, ly] = polar(180, 68)
  const [mx, my] = polar(90, 68)
  const [hx, hy] = polar(0, 68)

  const mid = (min + max) / 2

  return (
    <div className="gaugeCard">
      <h2 className="gaugeTitle">{label}</h2>
      <svg className="gauge" viewBox="0 0 300 190">
        <circle className="gaugeRim" cx={150} cy={150} r={90} />
        <circle className="gaugeFace" cx={150} cy={150} r={78} />
        {redZoneAbove > min && <path className="gaugeZone" d={redPath} />}
        <g>{ticks}</g>
        <line x1={150} y1={150} x2={nx} y2={ny} className="gaugeNeedle" />
        <circle className="gaugeHub" cx={150} cy={150} r={6} />
        <text className="gaugeNum" x={lx} y={ly + 4} textAnchor="middle">
          {min}
        </text>
        <text className="gaugeNum" x={mx} y={my + 4} textAnchor="middle">
          {mid}
        </text>
        <text className="gaugeNum" x={hx} y={hy + 4} textAnchor="middle">
          {max}
        </text>
      </svg>
      <div id="lcdWrap">
        <div id="lcd">{lcdText}</div>
      </div>
    </div>
  )
}
