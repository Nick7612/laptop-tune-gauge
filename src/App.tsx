import { useEffect, useState } from 'react'
import Gauge from './Gauge'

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

  const boost = noboost ? v * 0.5 : Math.min(10, v * (nosOn ? 2.2 : 1))
  const warp = v * 15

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

      <div className="gauges">
        <Gauge
          min={0}
          max={10}
          value={v}
          label="LAPTOP TUNE"
          redZoneAbove={7}
          lcdText={'TUNE // ' + v.toFixed(1)}
        />
        <Gauge
          min={0}
          max={10}
          value={boost}
          label="NOS BOOST"
          redZoneAbove={6.5}
          lcdText={'NOS // ' + boost.toFixed(1) + ' PSI'}
        />
        <Gauge
          min={0}
          max={150}
          value={warp}
          label="WARP DRIVE"
          redZoneAbove={110}
          lcdText={'WARP // ' + Math.round(warp) + ' MPH'}
        />
      </div>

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
