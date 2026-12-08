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
  const isSolid = solid || scrolled || pathname !== '/';

  const handleOpenLocation = () => {
    if (onOpenLocation) {
      onOpenLocation();
    } else {
      setLocalLocOpen(true);
    }
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === '/' && onNavigateSection) {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <>
      <header className={`navbar${isSolid ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <Link href="/" className="brand-logo-link" aria-label="Indomaret">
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

          <button type="button" className="btn-cta" onClick={handleOpenLocation}>
            Temukan Toko
          </button>
        </div>
      </header>

      {!onOpenLocation && (
        <LocationModal open={localLocOpen} onClose={() => setLocalLocOpen(false)} />
      )}
    </>
  );
}
