import React, { useState } from 'react'

/* ── Icons Cara Lama (abu/dim) ── */
function IconX() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#555" strokeWidth="1.8"/>
      <path d="M9 9l6 6M15 9l-6 6" stroke="#555" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

function IconKoin() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#555" strokeWidth="1.8"/>
      <path d="M12 7v1m0 8v1M9.5 9.5A2.5 2.5 0 0112 8a2.5 2.5 0 010 5 2.5 2.5 0 010 5 2.5 2.5 0 01-2.5-1.5" stroke="#555" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  )
}

function IconDokumen() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="#555" strokeWidth="1.8"/>
      <path d="M9 8h6M9 12h6M9 16h4" stroke="#555" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  )
}

/* ── Icons Solusi (teal) ── */
function IconCashless() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z"
        stroke="#2ECC9A" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M8.5 12l2.5 2.5 4.5-4.5" stroke="#2ECC9A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconDashboard() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 12l4-4 4 4 4-6 4 3" stroke="#2ECC9A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconOtomasi() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke="#2ECC9A" strokeWidth="1.8"/>
      <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"
        stroke="#2ECC9A" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  )
}

const LAMA = [
  { icon: <IconX />,       title: 'Rawan Curang',        desc: 'Bypass manual oleh karyawan tidak terkontrol.' },
  { icon: <IconKoin />,    title: 'Repot Koin & Fisik',  desc: 'Koin menyangkut, kotak uang rawan dibobol.' },
  { icon: <IconDokumen />, title: 'Rekap Manual Pusing',  desc: 'Laporan harian tidak akurat dan memakan waktu.' },
]

const SOLUSI = [
  { icon: <IconCashless />,  title: '100% Cashless & Anti-fraud', desc: 'Mesin hanya menyala saat pembayaran digital valid.' },
  { icon: <IconDashboard />, title: 'Dashboard Real-time',        desc: 'Pantau pendapatan detik itu juga dari smartphone.' },
  { icon: <IconOtomasi />,   title: 'Otomatisasi Total',          desc: 'Operasional 24/7 tanpa perlu kasir fisik.' },
]

function LamaItem({ icon, title, desc }) {
  return (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
      <div style={{ flexShrink: 0, marginTop: '2px' }}>{icon}</div>
      <div>
        <p style={{ fontWeight: 600, fontSize: '0.97rem', color: '#666', marginBottom: '5px', letterSpacing: '-0.01em', fontFamily: "'Lora', serif" }}>
          {title}
        </p>
        <p style={{ fontSize: '0.85rem', color: '#4a4a4a', lineHeight: 1.6, fontFamily: "'Lora', serif" }}>
          {desc}
        </p>
      </div>
    </div>
  )
}

function SolusiItem({ icon, title, desc }) {
  return (
    <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
      <div style={{
        flexShrink: 0,
        width: '42px',
        height: '42px',
        background: 'rgba(46,204,154,0.1)',
        border: '1px solid rgba(46,204,154,0.2)',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '2px',
      }}>
        {icon}
      </div>
      <div>
        <p style={{ fontWeight: 700, fontSize: '1rem', color: '#ffffff', marginBottom: '6px', letterSpacing: '-0.01em', fontFamily: "'Lora', serif" }}>
          {title}
        </p>
        <p style={{ fontSize: '0.875rem', color: '#8a8a8a', lineHeight: 1.65, fontFamily: "'Lora', serif" }}>
          {desc}
        </p>
      </div>
    </div>
  )
}

export default function Perbandingan() {
  return (
    <section style={{ background: '#111111' }}>
      <div style={{
        display: 'flex',
        minHeight: '520px',
      }}>

        {/* ── KIRI: Cara Lama ── */}
        <div style={{
          flex: '0 0 50%',
          background: '#161616',
          padding: 'clamp(48px, 6vw, 80px) clamp(32px, 5vw, 80px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}>
          <h2 style={{
            fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
            fontWeight: 700,
            color: '#4a4a4a',
            letterSpacing: '-0.03em',
            marginBottom: '40px',
            fontFamily: "'Lora', serif",
          }}>
            Cara Lama
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {LAMA.map(item => <LamaItem key={item.title} {...item} />)}
          </div>
        </div>

        {/* ── KANAN: Solusi Le IByar ── */}
        <div style={{
          flex: '0 0 50%',
          /* teal gradient kanan */
          background: 'radial-gradient(ellipse at 80% 50%, rgba(10,60,45,0.85) 0%, #131f1c 50%, #0f1a17 100%)',
          padding: 'clamp(48px, 6vw, 80px) clamp(32px, 5vw, 80px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <h2 style={{
            fontSize: 'clamp(1.6rem, 3vw, 2.1rem)',
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            marginBottom: '40px',
            fontFamily: "'Lora', serif",
          }}>
            Solusi Le IByar
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {SOLUSI.map(item => <SolusiItem key={item.title} {...item} />)}
          </div>
        </div>

      </div>
    </section>
  )
}