'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function ServiceCards() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll('.coin-3d').forEach((coin, i) => {
        gsap.to(coin, {
          y: i % 2 === 0 ? -9 : 9,
          rotation: `+=${i % 2 === 0 ? 12 : -12}`,
          duration: 1.8 + (i % 4) * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.14,
        });
      });

      gsap.to('.ip-scooter', {
        y: -5,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="services-grid">
      <div className="srv-card srv-item">
        <div className="srv-visual stage-klik">
          <div className="klik-phone">
            <div className="klik-phone-notch" aria-hidden="true" />
            <div className="klik-phone-screen">
              <video
                className="klik-video-clean"
                src="/klik-indomaret.mp4?v=2"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        </div>
        <div className="srv-info">
          <span className="srv-pill">E-COMMERCE</span>
          <h3>Klik Indomaret</h3>
          <p>Belanja harian dari rumah, kirim ekspres langsung dari gerai terdekat.</p>
        </div>
      </div>

      <div className="srv-card srv-item">
        <div className="srv-visual stage-isaku">
          <div className="wallet-scene">
            <div className="wallet-back" />
            <div className="w-card wc-1"><span>DEBIT VIRTUAL</span></div>
            <div className="w-card wc-2"><span>INDOMARET CARD</span></div>
            <div className="w-card wc-3"><span>GOLD MEMBER</span></div>
            <div className="w-card wc-4"><span>QRIS · i.saku</span></div>
            <div className="wallet-front">
              <div className="wallet-stitch" />
              <div className="wallet-logo-badge">
                <img src="/isaku-logo.png" alt="i.saku" />
              </div>
              <div className="wallet-clasp"><i /></div>
            </div>
          </div>
        </div>
        <div className="srv-info">
          <span className="srv-pill">E-WALLET</span>
          <h3>i.saku</h3>
          <p>Dompet digital resmi untuk QRIS, tarik tunai tanpa kartu, dan tagihan.</p>
        </div>
      </div>

      <div className="srv-card srv-item">
        <div className="srv-visual stage-poinku">
          <div className="poinku-scene">
            <div className="coin-3d c1"><span>P</span></div>
            <div className="coin-3d c2"><span>★</span></div>
            <div className="coin-3d c3"><span>P</span></div>
            <div className="coin-3d c4"><span>★</span></div>
            <div className="coin-3d c5"><span>P</span></div>
            <div className="coin-3d c6"><span>★</span></div>
            <div className="coin-3d c7"><span>P</span></div>

            <div className="poinku-phone">
              <div className="pp-notch" />
              <div className="pp-header">
                <img src="/logo.png" alt="" className="pp-mini-logo" />
                <span>Indomaret Poinku</span>
              </div>
              <div className="pp-banner">
                <small>BONUS MEMBER</small>
                <strong>+5 Stamp &amp; Koin</strong>
              </div>
              <div className="pp-cta-bar">Hubungkan i.saku</div>
              <div className="pp-tiles">
                <div><i /><span>Promo</span></div>
                <div><i /><span>Kupon</span></div>
                <div><i /><span>Stamp</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="srv-info">
          <span className="srv-pill">LOYALTY</span>
          <h3>Poinku</h3>
          <p>Kumpulkan stempel dan koin loyalitas untuk promo &amp; voucher eksklusif.</p>
        </div>
      </div>

      <div className="srv-card srv-item">
        <div className="srv-visual stage-indopaket">
          <div className="ip-orb">
            <img src="/indopaket-courier.jpg" alt="Kurir Indopaket" className="ip-courier-img" />
            <div className="ip-orb-tint" aria-hidden="true" />
          </div>
          <img
            src="/indopaket-scooter.png"
            alt="Skuter pengiriman Indopaket"
            className="ip-scooter"
          />
          <div className="ip-badge">
            <img src="/logo.png" alt="" />
            <span>INDOPAKET</span>
          </div>
        </div>
        <div className="srv-info">
          <span className="srv-pill">LOGISTIK</span>
          <h3>Indopaket</h3>
          <p>Kirim dan ambil paket fleksibel di ribuan gerai Indomaret dekat rumah.</p>
        </div>
      </div>
    </div>
  );
}
