import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar solid />
      <main className="subpage" style={{ display: 'grid', placeItems: 'center' }}>
        <div className="center-head" style={{ margin: 0 }}>
          <span className="eyebrow">404</span>
          <h1 className="sec-title">Halaman Tidak Ditemukan</h1>
          <p className="sec-desc">Halaman yang Anda tuju tidak tersedia.</p>
          <Link href="/" className="btn-cta btn-lg">Kembali ke Beranda</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
