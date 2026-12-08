'use client';

import { useEffect, useMemo, useState } from 'react';
import { ISLAND_REGIONS, STORE_LOCATIONS, type IslandRegion } from '@/data/catalog';

interface LocationModalProps {
  open: boolean;
  onClose: () => void;
}

const PAGE_SIZE = 80;

function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function LocationModal({ open, onClose }: LocationModalProps) {
  const [query, setQuery] = useState('');
  const [island, setIsland] = useState<'Semua' | IslandRegion>('Semua');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORE_LOCATIONS.filter((loc) => {
      const matchIsland = island === 'Semua' || loc.island === island;
      const matchQuery =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.province.toLowerCase().includes(q) ||
        loc.island.toLowerCase().includes(q);
      return matchIsland && matchQuery;
    });
  }, [query, island]);

  if (!open) return null;

  const trimmed = query.trim();
  const visibleItems = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visibleItems.length;

  return (
    <div
      className="app-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lokasi-modal-title"
      onClick={onClose}
    >
      <div className="app-modal-card loc-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="app-modal-head">
          <div>
            <h3 id="lokasi-modal-title">Lokasi Indomaret Seluruh Indonesia</h3>
            <p className="loc-modal-sub">
              {STORE_LOCATIONS.length} Kota &amp; Kabupaten · 38 Provinsi · Klik gerai untuk buka rute di Google Maps
            </p>
          </div>
          <button type="button" className="modal-x" onClick={onClose} aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className="loc-modal-body">
          <input
            type="search"
            className="modal-input"
            placeholder="Cari kota, kabupaten, atau provinsi (contoh: Medan, Bandung, Makassar, Jayapura)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            autoFocus
          />

          <div className="island-pills" role="tablist" aria-label="Filter wilayah Indonesia">
            <button
              type="button"
              className={`island-pill${island === 'Semua' ? ' is-active' : ''}`}
              onClick={() => {
                setIsland('Semua');
                setVisibleCount(PAGE_SIZE);
              }}
            >
              Semua ({STORE_LOCATIONS.length})
            </button>
            {ISLAND_REGIONS.map((reg) => (
              <button
                key={reg}
                type="button"
                className={`island-pill${island === reg ? ' is-active' : ''}`}
                onClick={() => {
                  setIsland(reg);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                {reg}
              </button>
            ))}
          </div>

          <ul className="store-list store-list-scroll">
            {trimmed.length >= 2 && (
              <li>
                <a
                  href={mapsUrl(`Indomaret ${trimmed} Indonesia`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-row-link store-row-direct"
                >
                  <span className="loc-pin-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="store-meta">
                    <strong>Cari semua Indomaret di &ldquo;{trimmed}&rdquo;</strong>
                    <small>Buka pencarian langsung di Google Maps</small>
                  </div>
                  <span className="store-badge">Maps →</span>
                </a>
              </li>
            )}

            {visibleItems.map((loc) => (
              <li key={loc.id}>
                <a
                  href={mapsUrl(loc.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-row-link"
                >
                  <span className="loc-pin-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="store-meta">
                    <strong>{loc.name}</strong>
                    <small>{loc.city}, {loc.province}</small>
                  </div>
                  <span className="store-badge">{loc.hours}</span>
                </a>
              </li>
            ))}

            {remaining > 0 && (
              <li>
                <button
                  type="button"
                  className="store-load-more"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  Tampilkan lebih banyak ({remaining} wilayah lainnya)
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
