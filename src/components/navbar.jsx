import React, { useEffect, useState } from 'react'

/* ── Chip/IoT SVG Icon ── */
function ChipIcon() {
  return (
    <svg
      width="20" height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <rect x="7" y="7" width="10" height="10" rx="1.5" stroke="#2ECC9A" strokeWidth="2" />
      <path d="M9 2V5M12 2V5M15 2V5"   stroke="#2ECC9A" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 19V22M12 19V22M15 19V22" stroke="#2ECC9A" strokeWidth="2" strokeLinecap="round" />
      <path d="M2 9H5M2 12H5M2 15H5"   stroke="#2ECC9A" strokeWidth="2" strokeLinecap="round" />
      <path d="M19 9H22M19 12H22M19 15H22" stroke="#2ECC9A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const NAV_LINKS = ['Cara Kerja', 'Fitur', 'Arsitektur', 'FAQ']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 6)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 999,
      height: '80px',
      background: scrolled ? 'rgba(17,17,17,0.94)' : '#1c1c1c',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      transition: 'background 0.25s ease',
    }}>
      <div style={{
        maxWidth: '1440px',
        height: '100%',
        margin: '0 auto',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
      }}>

        {/* ── Brand ── */}
        <a href="#" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontWeight: 700,
          fontSize: '1.05rem',
          letterSpacing: '-0.01em',
          flexShrink: 0,
          marginRight: '56px',
          color: '#ffffff',
        }}>
          <img src="/le-ibyar.png" alt="Le IByar" style={{ height: '85px' }} />
          Le IByar
        </a>

        {/* ── Nav Links ── */}
        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '36px', flex: 1 }}>
          {NAV_LINKS.map(label => (
            <NavLink key={label} label={label} />
          ))}
        </nav>

        {/* ── CTA ── */}
        <a
          href="#demo"
          style={{
            marginLeft: 'auto',
            background: '#2ECC9A',
            color: '#000',
            fontWeight: 600,
            fontSize: '0.9rem',
            padding: '10px 22px',
            borderRadius: '999px',
            flexShrink: 0,
            whiteSpace: 'nowrap',
            transition: 'background 0.15s, transform 0.15s',
            textDecoration: 'none',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#27b888'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = '#2ECC9A'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Jadwalkan Demo
        </a>

      </div>
    </header>
  )
}

function NavLink({ label }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={`#${label.toLowerCase().replace(' ', '-')}`}
      style={{
        fontSize: '1.05rem',
        fontWeight: 500,
        color: hovered ? '#fff' : '#999',
        transition: 'color 0.15s ease',
        whiteSpace: 'nowrap',
        textDecoration: 'none',
        fontFamily: "'Lora', serif",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </a>
  )
}