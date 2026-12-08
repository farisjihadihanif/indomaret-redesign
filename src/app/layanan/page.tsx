import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ServiceCards } from '@/components/ServiceCards';

export const metadata: Metadata = {
  title: 'Layanan',
  description: 'Ekosistem layanan digital Indomaret: Klik Indomaret, i.saku, Poinku, dan Indopaket.',
};

export default function LayananPage() {
  return (
    <>
      <Navbar solid />
      <main className="subpage">
        <div className="container">
          <div className="center-head">
            <span className="eyebrow">EKOSISTEM DIGITAL</span>
            <h1 className="sec-title">Bukan Sekadar Toko.</h1>
            <p className="sec-desc">
              Empat layanan terpadu yang memudahkan belanja harian, pembayaran QRIS, poin loyalitas, hingga pengiriman paket.
            </p>
          </div>
          <ServiceCards />
        </div>
      </main>
      <Footer />
    </>
  );
}
