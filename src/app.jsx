import React from 'react';
import Navbar from './components/navbar';
import Hero from './components/hero';
import CaraKerja from './components/carakerja';
import Perbandingan from './components/perbandingan';
import KontrolPenuh from './components/kontrolpenuh'
import Arsitektur from './components/arsitektur';
export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#111111' }}>
      <Navbar />
      <Hero />
      <CaraKerja />
      <Perbandingan />
       <KontrolPenuh />
          <Arsitektur />
    </div>
  );
}