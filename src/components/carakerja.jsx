import React, { useState } from 'react'

/* ── Icons ── */
function TapIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6" width="10" height="13" rx="2" stroke="#2ECC9A" strokeWidth="1.8"/>
      <path d="M16 8c1.5.8 2.5 2.4 2.5 4.2s-1 3.4-2.5 4.2" stroke="#2ECC9A" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M19 5.5C21.3 7 23 9.8 23 13s-1.7 6-4 7.5" stroke="#2ECC9A" strokeWidth="1.8" strokeLinecap="round" opacity="0.5"/>
    </svg>
  )
}

function PayIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" stroke="#2ECC9A" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M8.5 12l2.5 2.5 4.5-4.5" stroke="#2ECC9A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function StartIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#2ECC9A" strokeWidth="1.8"/>
      <path d="M12 7v5" stroke="#2ECC9A" strokeWidth="2" strokeLinecap="round"/>
      <path d="M8.5 8.5A5.5 5.5 0 1 0 15.5 8.5" stroke="#2ECC9A" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

const CARDS = [
  {
    num: '1.',
    label: 'Tap',
    icon: <TapIcon />,
    desc: 'Pelanggan scan QRIS/E-Wallet langsung di mesin.',
  },
  {
    num: '2.',
    label: 'Pay',
    icon: <PayIcon />,
    desc: 'Sistem mengonfirmasi pembayaran dalam 1 detik.',
  },
  {
    num: '3.',
    label: 'Start',
    icon: <StartIcon />,
    desc: 'IoT Relay otomatis menyalakan mesin tanpa kasir.',
  },
]

function StepCard({ num, label, icon, desc }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: '1 1 0',
        minWidth: 0,
        background: hovered ? '#222222' : '#1e1e1e',
        border: `1px solid ${hovered ? 'rgba(46,204,154,0.22)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: '18px',
        padding: '60px 52px 56px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'default',
      }}
    >
      {/* Icon box */}
      <div style={{
        width: '56px',
        height: '56px',
        background: '#111111',
        border: '1px solid rgba(46,204,154,0.18)',
        borderRadius: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '28px',
      }}>
        {icon}
      </div>

      {/* Title */}
      <h3 style={{
        fontWeight: 700,
        fontSize: '1.3rem',
        color: '#ffffff',
        marginBottom: '14px',
        letterSpacing: '-0.01em',
        fontFamily: "'Lora', serif",
      }}>
        {num} {label}
      </h3>

      {/* Desc */}
      <p style={{
        fontSize: '1rem',
        color: '#818181',
        lineHeight: 1.65,
        maxWidth: '220px',
        fontFamily: "'Lora', serif",
      }}>
        {desc}
      </p>
    </div>
  )
}

export default function CaraKerja() {
  return (
    <section
      id="cara-kerja"
      style={{
        background: '#111111',
        padding: '96px 0 104px',
      }}
    >
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '0 60px',
      }}>

        {/* ── Heading ── */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.6rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            marginBottom: '14px',
          }}>
            Tap, Pay, Start.
          </h2>
          <p style={{
            fontSize: '0.97rem',
            color: '#858585',
            letterSpacing: '0',
            lineHeight: 1.6,
          }}>
            Tiga langkah sederhana, seluruh operasional berjalan otomatis.
          </p>
        </div>

        {/* ── Cards ── */}
        <div style={{
          display: 'flex',
          gap: '28px',
          alignItems: 'stretch',
        }}>
          {CARDS.map(card => (
            <StepCard key={card.label} {...card} />
          ))}
        </div>

      </div>
    </section>
  )
}