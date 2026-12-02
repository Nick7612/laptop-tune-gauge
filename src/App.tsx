import { useEffect, useState } from 'react'

const CX = 150
const CY = 150

function modeOf(val: number, nosOn: boolean): string {
  if (nosOn) return 'N.O.S.!!!'
  if (val >= 9.5) return 'NOS ABSOLUTE'
  if (val >= 8) return 'NOS RUSH'
  if (val >= 6) return 'LIGHTSPEED'
  if (val >= 5) return 'WARP'
  if (val >= 3) return 'MONSTER'
  if (val >= 2) return 'GALLIC RUMBLE'
  if (val >= 1) return 'INTERCEPTOR'
  return 'STOCK'
}

function nextValue(prev: number, noboost: boolean, nosOn: boolean): number {
  let nv = prev
  if (noboost) {
    nv = nv + (Math.random() * 2.6 - 1.3) * 0.45
    nv = Math.min(2.6, Math.max(0, nv))
  } else if (nosOn) {
    if (Math.random() < 0.045) nv = Math.min(10, 7.5 + Math.random() * 2.5)
    nv = nv + (Math.min(10, nv + 0.9) - nv) * 0.06
  } else {
    nv = nv + (Math.random() * 10 - nv) * 0.02
    if (Math.random() < 0.012) nv = Math.min(10, Math.max(0, nv + Math.random() * 2.5 - 1.25))
  }
  return nv
}

export default function App() {
  const [v, setV] = useState(2.5)
  const [noboost, setNoboost] = useState(false)
  const [nosOn, setNosOn] = useState(false)
  const [visits] = useState(() => 13337 + Math.floor(Math.random() * 50))

  useEffect(() => {
    const id = setInterval(() => setV((prev) => nextValue(prev, noboost, nosOn)), 50)
    return () => clearInterval(id)
  }, [noboost, nosOn])

  const angle = (1 - v / 10) * 180

  const toggleNoBoost = () => {
    const nb = !noboost
    setNoboost(nb)
    if (nb) setV(1.2)
  }

  const toggleNos = () => {
    const n = !nosOn
    setNosOn(n)
    if (n) setV(9.5)
  }

  const randomTune = () => {
    setNoboost(false)
    setNosOn(false)
    setV(Math.random() * 10)
  }

  const ticks = Array.from({ length: 11 }, (_, i) => {
    const a = (1 - i / 10) * 180 * (Math.PI / 180)
    const x1 = CX + 68 * Math.cos(a)
    const y1 = CY - 68 * Math.sin(a)
    const x2 = CX + 80 * Math.cos(a)
    const y2 = CY - 80 * Math.sin(a)
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="gaugeTick" />
  })

  const modeLabel = 'MODE: ' + modeOf(v, nosOn)

  return (
    <div className="page">
      <div className="marquee">
        <div className="marqueeContent">
          WELCOME TO THE LAPTOP TUNE-O-MATIC 3000!!! *** OFFICIAL LAPTOP TUNING GEAR *** NO LAPTOPS
          WERE HARMED *** SIGN THE GUESTBOOK ***
        </div>
      </div>

      <h1 className="title">LAPTOP TUNE-O-MATIC 3000</h1>
      <h1 className="subtitle">The #1 Most Fluctuating Laptop Tune Gauge On The Internet</h1>

      <p className="blink">!!! WARNING: TUNING FOR OFFICIAL USE ONLY !!!</p>

      <div className="counter">YOU ARE VISITOR #{String(visits).slice(-7)}</div>

      <div className="gaugeBox">
        <svg className="gauge" viewBox="0 0 300 190">
          <path className="gaugeArcBg" d="M 75 150 A 75 75 0 0 1 225 150" />
          <path className="gaugeArcFg" d="M 75 150 A 75 75 0 0 1 225 150" />
          <g>{ticks}</g>
          <g transform={`rotate(${angle} ${CX} ${CY})`}>
            <line x1={CX} y1={CY} x2={CX - 75} y2={CY} className="gaugeNeedle" />
          </g>
          <text className="gaugeTxtSm" x={28} y={172} textAnchor="middle">
            0
          </text>
          <text className="gaugeTxtSm" x={272} y={172} textAnchor="middle">
            10
          </text>
        </svg>
      </div>

      <div id="lcdWrap">
        <div id="lcd">{'TUNE // ' + v.toFixed(1)}</div>
      </div>
      <div id="modeLabel">{modeLabel}</div>

      <div className="controls">
        <button id="btnNoBoost" className="tune-btn" onClick={toggleNoBoost}>
          NO BOOST
        </button>
        <button
          id="btnNos"
          className={`tune-btn nos${nosOn ? ' active' : ''}`}
          onClick={toggleNos}
        >
          N.O.S. MODE
        </button>
        <button id="btnRandom" className="tune-btn" onClick={randomTune}>
          RandoMeterron
        </button>
      </div>

      <hr className="rainbow" />

      <div className="funfact">*** FUN FACT: THIS GAUGE HAS NEVER SETTLED ***</div>

      <div className="footer">
        <p>
          &lt; <a href="#">Previous Tune</a> | <a href="#">Random Tune</a> |{' '}
          <a href="#">Next Tune</a> &gt;
        </p>
        <p>BEST VIEWED IN <b>Netscape NAVIGATOR 4.0</b> AT <b>800x600</b></p>
        <p>
          &copy; 2003 NICK&apos;S LAPTOP TUNING EMPORIUM. ALL RIGHTS RESERVED. NO LAPTOPS WERE
          TUNED BEFORE 2003.
        </p>
        <p>
          <a href="#">JOIN THE WEBRING!</a> | <a href="#">SIGN MY GUESTBOOK</a>
        </p>
      </div>
    </div>
  )
}
