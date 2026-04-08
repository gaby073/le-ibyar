import React, { useState } from 'react'

/* ── Tab data ── */
const TABS = [
  {
    id: 'laundry',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.7"/>
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.7"/>
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M14 17.5h7M17.5 14v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Coin Laundry',
    flow: [
      { icon: <QrisIcon />, label: 'Smartphone / QRIS' },
      { icon: <CloudIcon />, label: 'API Le IByar', active: true },
      { icon: <ChipIcon />, label: 'IoT Controller' },
      { icon: <MachineIcon />, label: 'Mesin Cuci' },
    ],
    title: 'Self-Service / Coin Laundry',
    desc: 'Menggantikan slot koin/token fisik dengan modul IoT pintar yang terhubung langsung ke motherboard mesin cuci dan pengering. Mesin hanya akan menyala setelah sistem Le IByar memverifikasi pembayaran digital berhasil (Tap, Pay, Start).',
    badge: 'Fokus: Anti-Fraud & Bypass Koin',
    points: [
      { title: '100% Anti-Fraud',            desc: 'Karyawan tidak bisa menyalakan mesin secara manual (bypass).' },
      { title: 'Real-time Revenue',           desc: 'Laporan pendapatan tercatat detik itu juga di dashboard ERP.' },
      { title: 'Zero Hardware Maintenance',   desc: 'Tidak ada lagi koin nyangkut atau kotak uang dibobol.' },
    ],
  },
  {
    id: 'vending',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M8 6h8M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="7" y="17" width="10" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Vending Machine',
    flow: [
      { icon: <QrisIcon />, label: 'Smartphone / QRIS' },
      { icon: <CloudIcon />, label: 'API Le IByar', active: true },
      { icon: <ChipIcon />, label: 'IoT Controller' },
      { icon: <MachineIcon />, label: 'Vending Unit' },
    ],
    title: 'Vending Machine Cashless',
    desc: 'Integrasikan mesin vending Anda dengan sistem pembayaran digital. Tidak perlu lagi uang kertas atau koin — cukup scan QRIS dan produk otomatis keluar.',
    badge: 'Fokus: Cashless & Stok Real-time',
    points: [
      { title: 'Cashless 100%',        desc: 'Tidak ada lagi kembalian atau uang tersangkut di mesin.' },
      { title: 'Stok Otomatis',        desc: 'Notifikasi otomatis ketika stok produk hampir habis.' },
      { title: 'Multi-payment',        desc: 'Mendukung QRIS, e-wallet, dan transfer bank.' },
    ],
  },
  {
    id: 'cuci',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M8 12s1.5-2 4-2 4 2 4 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M9 9h.01M15 9h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Cuci Mandiri',
    flow: [
      { icon: <QrisIcon />, label: 'Smartphone / QRIS' },
      { icon: <CloudIcon />, label: 'API Le IByar', active: true },
      { icon: <ChipIcon />, label: 'IoT Controller' },
      { icon: <MachineIcon />, label: 'Stasiun Cuci' },
    ],
    title: 'Cuci Mandiri Otomatis',
    desc: 'Ubah stasiun cuci Anda menjadi fully automated tanpa operator. Pelanggan bayar digital, mesin langsung aktif sesuai program yang dipilih.',
    badge: 'Fokus: Operasional 24/7',
    points: [
      { title: 'Tanpa Operator',     desc: 'Mesin berjalan 24/7 tanpa perlu kasir atau penjaga.' },
      { title: 'Pilih Program',      desc: 'Pelanggan bisa pilih program cuci sebelum bayar.' },
      { title: 'Laporan Harian',     desc: 'Rekap pendapatan otomatis setiap hari ke WhatsApp/email.' },
    ],
  },
  {
    id: 'pijat',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M8 6V4M16 6V4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Kursi Pijat',
    flow: [
      { icon: <QrisIcon />, label: 'Smartphone / QRIS' },
      { icon: <CloudIcon />, label: 'API Le IByar', active: true },
      { icon: <ChipIcon />, label: 'IoT Controller' },
      { icon: <MachineIcon />, label: 'Kursi Pijat' },
    ],
    title: 'Kursi Pijat Self-Service',
    desc: 'Pasang IoT relay pada kursi pijat di mall, bandara, atau lobby. Pelanggan scan, bayar, duduk — kursi otomatis aktif sesuai durasi yang dibeli.',
    badge: 'Fokus: Revenue Pasif',
    points: [
      { title: 'Durasi Fleksibel',   desc: 'Pilih 15, 30, atau 60 menit — bayar sesuai pilihan.' },
      { title: 'Revenue Pasif',      desc: 'Tidak perlu staff — mesin bekerja sendiri sepanjang hari.' },
      { title: 'Anti-bypass',        desc: 'Kursi hanya aktif setelah pembayaran terverifikasi.' },
    ],
  },
  {
    id: 'custom',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="7" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M9 2V5M12 2V5M15 2V5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M9 19V22M12 19V22M15 19V22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M2 9H5M2 12H5M2 15H5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M19 9H22M19 12H22M19 15H22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Custom Solution',
    flow: [
      { icon: <QrisIcon />, label: 'Perangkat Anda' },
      { icon: <CloudIcon />, label: 'API Le IByar', active: true },
      { icon: <ChipIcon />, label: 'Custom IoT' },
      { icon: <MachineIcon />, label: 'Mesin Custom' },
    ],
    title: 'Custom IoT Solution',
    desc: 'Punya mesin atau perangkat unik? Tim Le IByar siap membangun integrasi custom sesuai kebutuhan spesifik bisnis Anda — dari hardware hingga dashboard.',
    badge: 'Fokus: Integrasi Kustom',
    points: [
      { title: 'Konsultasi Gratis',  desc: 'Diskusikan kebutuhan Anda langsung dengan tim engineer.' },
      { title: 'API Terbuka',        desc: 'Dokumentasi API lengkap untuk integrasi sistem apapun.' },
      { title: 'SLA Terjamin',       desc: 'Dukungan teknis 24/7 dengan response time < 1 jam.' },
    ],
  },
]

/* ── SVG Node Icons ── */
function QrisIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6"/>
      <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6"/>
      <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6"/>
      <rect x="5" y="5" width="3" height="3" fill="currentColor" rx="0.5"/>
      <rect x="16" y="5" width="3" height="3" fill="currentColor" rx="0.5"/>
      <rect x="5" y="16" width="3" height="3" fill="currentColor" rx="0.5"/>
      <path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 17h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function CloudIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
    </svg>
  )
}

function ChipIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="7" y="7" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M9 2V5M12 2V5M15 2V5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M9 19V22M12 19V22M15 19V22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M2 9H5M2 12H5M2 15H5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M19 9H22M19 12H22M19 15H22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  )
}

function MachineIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="3" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="1.7"/>
      <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M8 7h2M13 7h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

/* ── Flow Diagram ── */
function FlowDiagram({ nodes }) {
  return (
    <div style={{
      background: '#1a1a1a',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '12px',
      padding: '28px 32px',
      marginBottom: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '0',
    }}>
      {nodes.map((node, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < nodes.length - 1 ? '1' : '0' }}>
          {/* Node */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <div style={{
              color: node.active ? '#2ECC9A' : '#555',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {node.icon}
            </div>
            <span style={{
              fontSize: '0.7rem',
              color: node.active ? '#2ECC9A' : '#555',
              fontFamily: node.active ? 'monospace' : 'inherit',
              letterSpacing: node.active ? '0.04em' : '0',
              whiteSpace: 'nowrap',
            }}>
              {node.label}
            </span>
          </div>

          {/* Connector line */}
          {i < nodes.length - 1 && (
            <div style={{
              flex: 1,
              height: '1px',
              margin: '0 12px',
              marginBottom: '20px',
              background: i === 1
                ? 'linear-gradient(90deg, #2ECC9A, #2ECC9A)'
                : 'repeating-linear-gradient(90deg, #333 0, #333 4px, transparent 4px, transparent 10px)',
            }} />
          )}
        </div>
      ))}
    </div>
  )
}

/* ── Check item ── */
function CheckItem({ title, desc }) {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
        <path d="M20 6L9 17l-5-5" stroke="#2ECC9A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div>
        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{title}</span>
        <p style={{ fontSize: '0.82rem', color: '#777', marginTop: '3px', lineHeight: 1.55 }}>{desc}</p>
      </div>
    </div>
  )
}

/* ── Main Component ── */
export default function Arsitektur() {
  const [active, setActive] = useState('laundry')
  const tab = TABS.find(t => t.id === active)

  return (
    <section id="arsitektur" style={{ background: '#111111', padding: '96px 0 104px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 40px' }}>

        {/* ── Heading ── */}
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <h2 style={{
            fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#fff',
            marginBottom: '14px',
          }}>
            Arsitektur Integrasi untuk Setiap Kebutuhan Anda.
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#777', lineHeight: 1.6 }}>
            Pilih jenis bisnis Anda dan lihat bagaimana Le IByar mengambil alih kerumitan operasional.
          </p>
        </div>

        {/* ── Tabs ── */}
        <div style={{
          display: 'flex',
          gap: '0',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          marginBottom: '28px',
          overflowX: 'auto',
        }}>
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '12px 20px',
                background: 'none',
                border: 'none',
                borderBottom: active === t.id ? '2px solid #2ECC9A' : '2px solid transparent',
                color: active === t.id ? '#fff' : '#666',
                fontSize: '0.875rem',
                fontWeight: active === t.id ? 600 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'color 0.15s, border-color 0.15s',
                marginBottom: '-1px',
                fontFamily: 'inherit',
              }}
            >
              <span style={{ color: active === t.id ? '#2ECC9A' : '#555', display: 'flex' }}>
                {t.icon}
              </span>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Content card ── */}
        <div style={{
          background: '#181818',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '16px',
          padding: '32px',
        }}>
          {/* Flow diagram */}
          <FlowDiagram nodes={tab.flow} />

          {/* 2-col: title+desc+badge | checklist */}
          <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-start' }}>

            {/* LEFT */}
            <div style={{ flex: '0 0 42%' }}>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: '#fff',
                letterSpacing: '-0.02em',
                marginBottom: '14px',
              }}>
                {tab.title}
              </h3>
              <p style={{
                fontSize: '0.875rem',
                color: '#777',
                lineHeight: 1.7,
                marginBottom: '22px',
              }}>
                {tab.desc}
              </p>
              <div style={{
                display: 'inline-block',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '6px',
                padding: '6px 14px',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: '#ccc',
              }}>
                {tab.badge}
              </div>
            </div>

            {/* RIGHT */}
            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
              paddingTop: '4px',
            }}>
              {tab.points.map(p => <CheckItem key={p.title} {...p} />)}
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}