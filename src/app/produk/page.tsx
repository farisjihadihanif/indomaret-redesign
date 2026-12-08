'use client';

import { useEffect, useRef, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PRODUCT_CATEGORIES } from '@/data/catalog';
import { SHELF_SCENES } from '@/data/scenes';

export default function ProdukPage() {
  const [activeCat, setActiveCat] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgsRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;

    const drawFrame = (frameIndex: number) => {
      const idx = Math.max(0, Math.min(SHELF_SCENES.length - 1, Math.round(frameIndex)));
      const img = imgsRef.current[idx];
      if (!img || !img.complete || !img.naturalWidth) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const targetFrame = Math.round(((activeCat + 0.5) / PRODUCT_CATEGORIES.length) * (SHELF_SCENES.length - 1));
      drawFrame(targetFrame);
    };

    SHELF_SCENES.forEach((src, i) => {
      if (imgsRef.current[i]) return;
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (disposed) return;
        if (i === 0 || i === Math.round(((activeCat + 0.5) / PRODUCT_CATEGORIES.length) * (SHELF_SCENES.length - 1))) {
          resize();
        }
      };
      imgsRef.current[i] = img;
    });

    resize();
    window.addEventListener('resize', resize);
    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
    };
  }, [activeCat]);

  const progressPct = Math.round(((activeCat + 1) / PRODUCT_CATEGORIES.length) * 100);

  return (
    <>
      <Navbar solid />
      <main className="shelf-track">
        <div className="shelf-pin">
          <div className="container shelf-layout">
            <div className="shelf-card">
              <span className="eyebrow">PRODUK KAMI</span>
              <h1 className="sec-title">Apapun yang<br />Kamu Butuhkan.</h1>
              <p className="sec-desc">
                Ribuan produk pilihan tersusun rapi di setiap rak gerai — dari kebutuhan rumah tangga, camilan favorit, hingga minuman dingin.
              </p>

              <ul className="cat-list">
                {PRODUCT_CATEGORIES.map((cat, idx) => (
                  <li
                    key={cat.code}
                    className={`cat-item${activeCat === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveCat(idx)}
                  >
                    <span className="cat-dot">{cat.code}</span>
                    <div>
                      <strong>{cat.name}</strong>
                      <small>{cat.summary}</small>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="shelf-progress-bar">
                <div className="shelf-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className="shelf-stage">
              <canvas
                ref={canvasRef}
                className="media-canvas"
                aria-label="Rak produk Indomaret berdasarkan kategori"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
