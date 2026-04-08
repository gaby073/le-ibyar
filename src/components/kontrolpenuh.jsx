import React, { useEffect, useRef, useState } from 'react'

/* ── Bar chart data ── */
const BARS = [
  { h: 42, active: false },
  { h: 62, active: false },
  { h: 100, active: true  },  // tallest, teal bright + dot
  { h: 55,  active: false },
  { h: 80,  active: false },
]

function BarChart() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{
      display: 'flex',
      alignItems: 'flex-end',
      gap: '10px',
      height: '220px',
      padding: '0 4px',
    }}>
      {BARS.map((bar, i) => (
        <div key={i} style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          height: '100%',
          position: 'relative',
        }}>
          {/* dot on tallest bar */}
          {bar.active && (
            <div style={{
              position: 'absolute',
              top: animated ? `calc(${100 - bar.h}% - 6px)` : '100%',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#2ECC9A',
              border: '2px solid #111',
              zIndex: 2,
              transition: `top 0.8s cubic-bezier(.22,1,.36,1) ${i * 0.08}s`,
            }} />
          )}
          <div style={{
            width: '100%',
            height: animated ? `${bar.h}%` : '0%',
            background: bar.active
              ? 'linear-gradient(180deg, #2ECC9A 0%, #1fa87a 100%)'
              : 'linear-gradient(180deg, #2a5a4a 0%, #1e3d32 100%)',
            borderRadius: '6px 6px 3px 3px',
            transition: `height 0.75s cubic-bezier(.22,1,.36,1) ${i * 0.08}s`,
          }} />
        </div>
      ))}
    </div>
  )
}

/* ── Dashboard Mockup ── */
function DashboardMockup() {
  return (
    <div style={{
      background: '#1a1a1a',
      border: '1px solid rgba(255,255,255,0.09)',
      borderRadius: '16px',
      overflow: 'hidden',
      width: '100%',
      maxWidth: '660px',
      boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
    }}>
      {/* Title bar */}
      <div style={{
        background: '#1e1e1e',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* traffic lights */}
        <div style={{ display: 'flex', gap: '7px' }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <div key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c, opacity: 0.8 }} />
          ))}
        </div>
        <span style={{ fontSize: '0.72rem', color: '#555', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
          Le IByar ERP
        </span>
      </div>

      {/* Fake UI rows */}
      <div style={{ padding: '18px 20px 0' }}>
        {/* row of skeleton blocks */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <div style={{ height: '28px', flex: 2, background: '#252525', borderRadius: '6px' }} />
          <div style={{ height: '28px', flex: 1.2, background: '#2a2a2a', borderRadius: '6px' }} />
          <div style={{ width: '100px', height: '28px', background: 'rgba(46,204,154,0.18)', border: '1px solid rgba(46,204,154,0.3)', borderRadius: '6px' }} />
        </div>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
          <div style={{ height: '10px', flex: 1.6, background: '#222', borderRadius: '4px' }} />
          <div style={{ height: '10px', flex: 0.8, background: '#222', borderRadius: '4px' }} />
        </div>

        {/* Bar chart */}
        <BarChart />
      </div>

      {/* Bottom label */}
      <div style={{
        padding: '18px 20px 22px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <p style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '5px' }}>
          Laporan Keuangan Real-time
        </p>
        <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: 1.5 }}>
          Export data CSV/PDF langsung dari<br />genggaman Anda.
        </p>
      </div>
    </div>
  )
}

/* ── Side text item ── */
function SideItem({ tag, title, desc, align = 'left' }) {
  return (
    <div style={{ textAlign: align, maxWidth: '220px' }}>
      <p style={{
        fontSize: '0.78rem',
        fontWeight: 600,
        color: '#2ECC9A',
        marginBottom: '8px',
        letterSpacing: '0.01em',
      }}>
        {tag}
      </p>
      <h3 style={{
        fontSize: '1.05rem',
        fontWeight: 800,
        color: '#ffffff',
        letterSpacing: '-0.02em',
        marginBottom: '10px',
        lineHeight: 1.3,
      }}>
        {title}
      </h3>
      <p style={{
        fontSize: '0.83rem',
        color: '#6a6a6a',
        lineHeight: 1.65,
      }}>
        {desc}
      </p>
    </div>
  )
}

export default function KontrolPenuh() {
  return (
    <section style={{
      background: '#111111',
      padding: '96px 0 104px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 40px',
      }}>

        {/* ── Heading ── */}
        <h2 style={{
          textAlign: 'center',
          fontSize: 'clamp(1.9rem, 3.8vw, 2.7rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: '#ffffff',
          marginBottom: '64px',
        }}>
          Kontrol Penuh di Tangan Anda.
        </h2>

        {/* ── 3-col layout: left | dashboard | right ── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
        }}>

          {/* LEFT */}
          <div style={{
            flex: '0 0 200px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            paddingTop: '40px',
          }}>
            <SideItem
              tag="Settlement Cepat"
              title="Auto-Settlement Harian"
              desc="Dana langsung masuk ke rekening tanpa jeda waktu lama."
              align="left"
            />
          </div>

          {/* CENTER: Dashboard */}
          <div style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
          }}>
            <DashboardMockup />
          </div>

          {/* RIGHT */}
          <div style={{
            flex: '0 0 200px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            paddingTop: '40px',
          }}>
            <SideItem
              tag="Peringatan Dini"
              title="AI Predictive Maintenance IoT"
              desc="Sistem mendeteksi anomali arus listrik sebelum mesin rusak."
              align="left"
            />
          </div>

        </div>
      </div>
    </section>
  )
}