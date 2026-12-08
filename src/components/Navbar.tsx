'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LocationModal } from './LocationModal';

interface NavbarProps {
  solid?: boolean;
  scrolled?: boolean;
  onNavigateSection?: (sectionId: string) => void;
  onOpenLocation?: () => void;
}

export function Navbar({
  solid = false,
  scrolled = false,
  onNavigateSection,
  onOpenLocation,
}: NavbarProps) {
  const pathname = usePathname();
  const [localLocOpen, setLocalLocOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isSolid = solid || scrolled || menuOpen || pathname !== '/';

  const handleOpenLocation = () => {
    setMenuOpen(false);
    if (onOpenLocation) {
      onOpenLocation();
    } else {
      setLocalLocOpen(true);
    }
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    if (pathname === '/' && onNavigateSection) {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <>
      <header className={`navbar${isSolid ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <Link href="/" className="brand-logo-link" aria-label="Indomaret" onClick={() => setMenuOpen(false)}>
            <img src="/logo.png" alt="Indomaret" className="brand-logo-img" />
          </Link>

          <nav className="nav-links" aria-label="Navigasi utama">
            <Link
              href="/#produk"
              className={pathname === '/produk' ? 'is-active' : undefined}
              onClick={(e) => handleSectionClick(e, 'produk')}
            >
              Produk
            </Link>
            <Link
              href="/#layanan"
              className={pathname === '/layanan' ? 'is-active' : undefined}
              onClick={(e) => handleSectionClick(e, 'layanan')}
            >
              Layanan
            </Link>
            <button type="button" className="nav-link-btn" onClick={handleOpenLocation}>
              Lokasi
            </button>
          </nav>

          <div className="nav-actions">
            <button type="button" className="btn-cta nav-cta-btn" onClick={handleOpenLocation}>
              Temukan Toko
            </button>
            <button
              type="button"
              className="nav-hamburger"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            <Link href="/#produk" onClick={(e) => handleSectionClick(e, 'produk')}>
              Produk
            </Link>
            <Link href="/#layanan" onClick={(e) => handleSectionClick(e, 'layanan')}>
              Layanan
            </Link>
            <button type="button" onClick={handleOpenLocation}>
              Lokasi Seluruh Indonesia
            </button>
          </div>
        )}
      </header>

      {!onOpenLocation && (
        <LocationModal open={localLocOpen} onClose={() => setLocalLocOpen(false)} />
      )}
    </>
  );
}
