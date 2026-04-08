import React, { useEffect, useState } from 'react'

/* ── Animasi dot pulse via keyframe inject ── */
const pulseStyle = `
  @keyframes leDotPulse {
    0%, 100% { box-shadow: 0 0 5px 1px rgba(46,204,154,0.7); }
    50%       { box-shadow: 0 0 14px 3px rgba(46,204,154,1); }
  }
`

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [btnHover, setBtnHover] = useState(false)

  useEffect(() => {
    // inject keyframe sekali
    if (!document.getElementById('le-pulse')) {
      const tag = document.createElement('style')
      tag.id = 'le-pulse'
      tag.textContent = pulseStyle
      document.head.appendChild(tag)
    }
    // fade in
    const t = setTimeout(() => setMounted(true), 60)
    return () => clearTimeout(t)
  }, [])

  return (
    <main style={{
      /* full viewport, konten di tengah persis */
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      paddingTop: '80px',          /* offset navbar */
      background: '#111111',

      /* fade-in animasi */
      opacity: mounted ? 1 : 0,
      transform: mounted ? 'translateY(0)' : 'translateY(14px)',
      transition: 'opacity 0.55s ease, transform 0.55s ease',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: '860px',
        padding: '0 24px',
      }}>

        {/* ── Badge ── */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '999px',
          padding: '6px 16px 6px 12px',
          fontSize: '0.8rem',
          fontWeight: 500,
          color: '#c8c8c8',
          marginBottom: '32px',
          letterSpacing: '0.01em',
          background: 'transparent',
        }}>
          {/* dot hijau blink */}
          <span style={{
            display: 'inline-block',
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: '#2ECC9A',
            flexShrink: 0,
            animation: 'leDotPulse 2s ease-in-out infinite',
          }} />
          Sistem Operasional Masa Depan
        </div>

        {/* ── Judul Utama ── */}
        <h1 style={{
          fontSize: 'clamp(2.8rem, 7.2vw, 5.4rem)',
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.0,
          color: '#ffffff',
          marginBottom: '28px',
          whiteSpace: 'nowrap',
        }}>
          Otomatisasi Bisnis Anda.
        </h1>

        {/* ── Subtitle ── */}
        <p style={{
          fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
          fontWeight: 400,
          color: '#ffffff',
          marginBottom: '8px',
          lineHeight: 1.5,
          fontFamily: "'Lora', serif",
        }}>
          <strong style={{ fontWeight: 700 }}>Le IByar:</strong>{' '}
          Integrasi IoT &amp; Payment B2B Terbaik.
        </p>

        {/* ── Deskripsi ── */}
        <p style={{
          fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
          color: '#717171',
          marginBottom: '44px',
          lineHeight: 1.6,
          fontFamily: "'Lora', serif",
        }}>
          One-stop solution Hardware, Payment &amp; ERP untuk mesin self-service Anda.
        </p>

        {/* ── CTA Button ── */}
        <a
          href="#demo"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: btnHover ? '#27b888' : '#2ECC9A',
            color: '#000000',
            fontWeight: 700,
            fontSize: '1rem',
            padding: '16px 56px',
            borderRadius: '999px',
            letterSpacing: '-0.01em',
            transform: btnHover ? 'translateY(-2px)' : 'translateY(0)',
            boxShadow: btnHover ? '0 12px 32px rgba(46,204,154,0.28)' : 'none',
            transition: 'background 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease',
            cursor: 'pointer',
            textDecoration: 'none',
          }}
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
        >
          Jadwalkan Demo
        </a>

      </div>
    </main>
  )
}