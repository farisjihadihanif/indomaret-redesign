'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { STORE_LOCATIONS } from '@/data/catalog';

function mapsHref(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function LokasiPage() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filtered = STORE_LOCATIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.province.toLowerCase().includes(q)
  );

  return (
    <>
      <Navbar solid />
      <main className="subpage">
        <div className="container">
          <div className="center-head">
            <span className="eyebrow">JARINGAN GERAI SELURUH INDONESIA</span>
            <h1 className="sec-title">Temukan Gerai Indomaret.</h1>
            <p className="sec-desc">
              Pilih kota atau wilayah di bawah untuk langsung membuka petunjuk arah gerai Indomaret di Google Maps.
            </p>
          </div>

          <div className="locator-box">
            <div className="locator-toolbar">
              <input
                type="search"
                className="modal-input"
                style={{ marginBottom: 0 }}
                placeholder="Cari kota atau provinsi (Jakarta, Medan, Bandung, Makassar, Bali...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <a
                href={mapsHref(query.trim() ? `Indomaret ${query.trim()}` : 'Indomaret terdekat')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                style={{ whiteSpace: 'nowrap' }}
              >
                Buka Maps
              </a>
            </div>

            <ul className="store-list store-list-scroll">
              {filtered.map((store) => (
                <li key={store.id}>
                  <a
                    href={mapsHref(store.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="store-row-link"
                  >
                    <span className="loc-pin-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx={12} cy={10} r={3} />
                      </svg>
                    </span>
                    <div className="store-meta">
                      <strong>{store.name}</strong>
                      <small>{store.city}, {store.province}</small>
                    </div>
                    <span className="store-badge">{store.hours}</span>
                  </a>
                </li>
              ))}
              {filtered.length === 0 && (
                <li>
                  <a
                    href={mapsHref(`Indomaret ${query.trim()}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="store-row-link"
                  >
                    <span className="loc-pin-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx={12} cy={10} r={3} />
                      </svg>
                    </span>
                    <div className="store-meta">
                      <strong>Cari &ldquo;Indomaret {query.trim()}&rdquo; di Google Maps</strong>
                      <small>Klik untuk melihat seluruh gerai di lokasi tersebut</small>
                    </div>
                    <span className="store-badge">Maps →</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
