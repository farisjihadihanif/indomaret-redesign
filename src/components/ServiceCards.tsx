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

      gsap.to('.klik-feed-track', {
        y: -52,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.ip-svg-rig', {
        y: -5,
        duration: 1.5,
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
              <div className="klik-app-bar">
                <span className="klik-search-pill">Cari di Klik Indomaret</span>
              </div>
              <div className="klik-feed-track">
                <div className="klik-xpress-row">
                  <span className="kx-gold">Belanja Xpress</span>
                  <span className="kx-soft">1 Jam</span>
                </div>
                <div className="klik-promo-banner">
                  <small>PROMO HARI INI</small>
                  <strong>DISKON S.D 44%</strong>
                </div>
                <div className="klik-mini-grid">
                  <span className="km-tile km-b">Makanan</span>
                  <span className="km-tile km-r">Minuman</span>
                  <span className="km-tile km-y">Dapur</span>
                  <span className="km-tile km-b">Harian</span>
                </div>
                <div className="klik-promo-banner klik-promo-alt">
                  <small>GRATIS ONGKIR</small>
                  <strong>Kirim dari Gerai</strong>
                </div>
              </div>
              <div className="klik-tab-bar" aria-hidden="true">
                <i className="kt-active" />
                <i />
                <i className="kt-qr" />
                <i />
                <i />
              </div>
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
                <svg viewBox="0 0 64 74" width={40} height={46} fill="none" aria-label="i.saku">
                  <defs>
                    <linearGradient id="isakuGradA" x1="12" y1="20" x2="52" y2="54" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#1D4ED8" />
                      <stop offset="1" stopColor="#06B6D4" />
                    </linearGradient>
                    <linearGradient id="isakuDot" x1="25" y1="4" x2="39" y2="18" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FACC15" />
                      <stop offset="1" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                  <circle cx="32" cy="11" r="6.5" fill="url(#isakuDot)" />
                  <rect x="17" y="21" width="30" height="34" rx="10" fill="url(#isakuGradA)" />
                  <rect x="26" y="27" width="12" height="22" rx="6" fill="#FFFFFF" />
                  <text x="32" y="69" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif">
                    i.saku
                  </text>
                </svg>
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
                <span className="pp-tricolor" aria-hidden="true"><i /><i /><i /></span>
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
          <div className="ip-svg-rig">
            <svg
              viewBox="0 0 240 176"
              width={220}
              height={162}
              fill="none"
              role="img"
              aria-label="Kurir skuter dan paket Indopaket"
            >
              <defs>
                <linearGradient id="ipBodyBlue" x1="40" y1="70" x2="195" y2="145" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0EA5E9" />
                  <stop offset="0.55" stopColor="#005BAC" />
                  <stop offset="1" stopColor="#003E7E" />
                </linearGradient>
                <linearGradient id="ipBoxGrad" x1="142" y1="36" x2="208" y2="104" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FDE68A" />
                  <stop offset="0.55" stopColor="#F59E0B" />
                  <stop offset="1" stopColor="#B45309" />
                </linearGradient>
              </defs>

              {/* Ambient shadow & speed streaks */}
              <ellipse cx="122" cy="158" rx="82" ry="9" fill="#09214D" fillOpacity="0.14" />
              <rect x="196" y="64" width="32" height="4" rx="2" fill="#FFCB05" />
              <rect x="204" y="74" width="22" height="4" rx="2" fill="#E31E24" />
              <rect x="198" y="84" width="28" height="4" rx="2" fill="#005BAC" />

              {/* Stacked Indopaket parcel boxes on rear rack */}
              <rect x="148" y="42" width="44" height="32" rx="6" fill="url(#ipBoxGrad)" stroke="#78350F" strokeWidth="2.5" />
              <rect x="166" y="42" width="8" height="32" fill="#E31E24" />
              <rect x="148" y="55" width="44" height="6" fill="#005BAC" />

              <rect x="144" y="74" width="52" height="28" rx="6" fill="url(#ipBoxGrad)" stroke="#78350F" strokeWidth="2.5" />
              <rect x="144" y="85" width="52" height="6" fill="#E31E24" />

              {/* Courier rider */}
              <path d="M114 48 C114 34 134 34 136 48 Z" fill="#E31E24" stroke="#0F172A" strokeWidth="2.5" />
              <path d="M107 47 L137 47" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx="122" cy="54" r="9.5" fill="#FDBA74" stroke="#0F172A" strokeWidth="2.2" />
              <circle cx="118.5" cy="53" r="1.4" fill="#0F172A" />
              <path d="M116 58 Q120 61 124 58" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />

              {/* Courier uniform (Indomaret blue + yellow collar) */}
              <path d="M116 64 L138 64 L145 96 L112 96 Z" fill="#005BAC" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M119 64 L133 64 L126 73 Z" fill="#FFCB05" />
              {/* Arm reaching handlebar */}
              <path d="M120 72 L94 78" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
              <path d="M120 72 L94 78" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />

              {/* Legs */}
              <path d="M128 96 L102 108 L108 134" stroke="#1E293B" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="96" y="131" width="18" height="8" rx="4" fill="#E31E24" stroke="#0F172A" strokeWidth="2" />

              {/* Scooter seat */}
              <rect x="112" y="96" width="82" height="11" rx="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2.2" />

              {/* Scooter body */}
              <path
                d="M72 72 L86 72 L96 126 L136 126 L146 107 L192 107 C200 107 204 118 194 134 L144 138 L78 138 L66 112 Z"
                fill="url(#ipBodyBlue)"
                stroke="#0F172A"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              {/* Indomaret tricolor stripe on scooter side */}
              <path d="M148 117 L186 117" stroke="#FFCB05" strokeWidth="4" strokeLinecap="round" />
              <path d="M150 123 L182 123" stroke="#E31E24" strokeWidth="3.5" strokeLinecap="round" />

              {/* Headlight & mirror */}
              <rect x="64" y="68" width="12" height="16" rx="5" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.4" />
              <line x1="82" y1="70" x2="88" y2="56" stroke="#0F172A" strokeWidth="2.4" />
              <ellipse cx="90" cy="54" rx="6" ry="4" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />

              {/* Front & Rear wheels */}
              <circle cx="68" cy="140" r="18" fill="#0F172A" />
              <circle cx="68" cy="140" r="9.5" fill="#E2E8F0" />
              <circle cx="68" cy="140" r="4" fill="#005BAC" />

              <circle cx="172" cy="140" r="18" fill="#0F172A" />
              <circle cx="172" cy="140" r="9.5" fill="#E2E8F0" />
              <circle cx="172" cy="140" r="4" fill="#005BAC" />

              {/* Exhaust */}
              <rect x="148" y="132" width="38" height="10" rx="5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
            </svg>
          </div>
          <div className="ip-badge">
            <span className="pp-tricolor" aria-hidden="true"><i /><i /><i /></span>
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
