'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DIVE_SCENES, HERO_SCENES, SHELF_SCENES } from '@/data/scenes';
import { INDOMARET_APPS, PRODUCT_CATEGORIES } from '@/data/catalog';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ServiceCards } from './ServiceCards';
import { LocationModal } from './LocationModal';
import { IndonesiaNetworkMap } from './IndonesiaNetworkMap';

gsap.registerPlugin(ScrollTrigger);

export function IndomaretHome() {
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCat, setActiveCat] = useState(0);
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [locModalOpen, setLocModalOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const shelfSTRef = useRef<ScrollTrigger | null>(null);
  const shelfJumpRef = useRef<((index: number) => void) | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const shelfFillRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const shelfCanvasRef = useRef<HTMLCanvasElement>(null);
  const diveCanvasRef = useRef<HTMLCanvasElement>(null);
  const statGeraiRef = useRef<HTMLSpanElement>(null);
  const statProvRef = useRef<HTMLSpanElement>(null);
  const statEmpRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const heroCanvas = heroCanvasRef.current;
    const shelfCanvas = shelfCanvasRef.current;
    const diveCanvas = diveCanvasRef.current;
    if (!heroCanvas || !shelfCanvas || !diveCanvas) return;

    let disposed = false;
    let heroRaf = 0;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
      }
      setScrolled(window.scrollY > window.innerHeight * 0.75);
    });

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const makeSeq = (canvas: HTMLCanvasElement, sources: string[]) => {
      const ctx = canvas.getContext('2d')!;
      const imgs: HTMLImageElement[] = new Array(sources.length);
      let current = 0;

      const draw = (index: number) => {
        current = Math.max(0, Math.min(sources.length - 1, Math.round(index)));
        const img = imgs[current];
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
        draw(current);
      };

      window.addEventListener('resize', resize);
      return { canvas, ctx, imgs, sources, draw, resize, count: sources.length };
    };

    const heroSeq = makeSeq(heroCanvas, HERO_SCENES);
    const shelfSeq = makeSeq(shelfCanvas, SHELF_SCENES);
    const diveSeq = makeSeq(diveCanvas, DIVE_SCENES);
    const seqs = [heroSeq, shelfSeq, diveSeq];

    const total = seqs.reduce((acc, s) => acc + s.count, 0);
    let loaded = 0;
    let gsapCtx: gsap.Context | null = null;

    const onPointerMove = (e: PointerEvent) => {
      gsap.to(heroCanvas, {
        x: (e.clientX / window.innerWidth - 0.5) * -16,
        y: (e.clientY / window.innerHeight - 0.5) * -10,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };
    window.addEventListener('pointermove', onPointerMove);

    seqs.forEach((seq) => {
      seq.sources.forEach((src, i) => {
        const img = new Image();
        img.src = src;
        img.onload = img.onerror = () => {
          if (disposed) return;
          loaded++;
          setLoadPct(Math.round((loaded / total) * 100));
          if (i === 0) seq.resize();
          if (loaded >= total) {
            heroSeq.resize();
            shelfSeq.resize();
            diveSeq.resize();

            const overlap = 12;
            const loopLen = heroSeq.count - overlap;
            const fps = 10;
            let startTs = 0;

            const drawHeroFrame = (frameFloat: number, alpha: number) => {
              if (alpha <= 0.005) return;
              const clamped = Math.max(0, Math.min(heroSeq.count - 1, frameFloat));
              const i0 = Math.floor(clamped);
              const i1 = Math.min(heroSeq.count - 1, i0 + 1);
              const f = clamped - i0;
              const paint = (im: HTMLImageElement | undefined, a: number) => {
                if (!im || !im.complete || !im.naturalWidth || a <= 0.005) return;
                const cw = heroCanvas.width;
                const ch = heroCanvas.height;
                const scale = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
                const dw = im.naturalWidth * scale;
                const dh = im.naturalHeight * scale;
                heroSeq.ctx.globalAlpha = a;
                heroSeq.ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
              };
              paint(heroSeq.imgs[i0], alpha);
              if (f > 0.01 && i1 !== i0) paint(heroSeq.imgs[i1], alpha * f);
            };

            const playHero = (ts: number) => {
              if (disposed) return;
              heroRaf = requestAnimationFrame(playHero);
              if (!startTs) startTs = ts;
              const p = (((ts - startTs) / 1000) * fps) % loopLen;
              heroSeq.ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
              if (p < overlap) {
                const t = p / overlap;
                const smooth = t * t * (3 - 2 * t);
                drawHeroFrame(loopLen + p, 1);
                drawHeroFrame(p, smooth);
              } else {
                drawHeroFrame(p, 1);
              }
              heroSeq.ctx.globalAlpha = 1;
            };
            heroRaf = requestAnimationFrame(playHero);

            gsapCtx = gsap.context(() => {
              if (preloaderRef.current) {
                gsap.to(preloaderRef.current, {
                  yPercent: -100,
                  duration: 0.8,
                  ease: 'power4.inOut',
                  onComplete: () => setReady(true),
                });
              }

              gsap.set(heroCanvas, { scale: 1.04 });
              gsap.from('.hero-title .line span', { yPercent: 110, duration: 1.0, stagger: 0.14, ease: 'power4.out', delay: 0.3 });
              gsap.from('.hero-sub', { y: 24, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.55 });

              gsap.to(heroCanvas, {
                scale: 1.18,
                ease: 'none',
                scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
              });

              const shelfObj = { frame: 0 };
              const mm = gsap.matchMedia();

              shelfJumpRef.current = (index: number) => {
                setActiveCat(index);
                const st = shelfSTRef.current;
                if (st && lenisRef.current && window.innerWidth > 900) {
                  const targetY = st.start + ((index + 0.5) / PRODUCT_CATEGORIES.length) * (st.end - st.start);
                  lenisRef.current.scrollTo(targetY, { duration: 0.9 });
                  return;
                }
                const targetFrame = Math.round(((index + 0.5) / PRODUCT_CATEGORIES.length) * (shelfSeq.count - 1));
                gsap.to(shelfObj, {
                  frame: targetFrame,
                  duration: 0.65,
                  ease: 'power2.out',
                  onUpdate: () => shelfSeq.draw(shelfObj.frame),
                });
                if (shelfFillRef.current) {
                  shelfFillRef.current.style.width = `${Math.round(((index + 1) / PRODUCT_CATEGORIES.length) * 100)}%`;
                }
              };

              mm.add('(min-width: 901px)', () => {
                const shelfTL = gsap.timeline({
                  scrollTrigger: {
                    trigger: '#produk',
                    pin: '#shelf-pin',
                    start: 'top top',
                    end: '+=2400',
                    scrub: 0.65,
                    onUpdate: (self) => {
                      shelfSeq.draw(shelfObj.frame);
                      if (shelfFillRef.current) {
                        shelfFillRef.current.style.width = `${Math.round(self.progress * 100)}%`;
                      }
                      setActiveCat(Math.min(PRODUCT_CATEGORIES.length - 1, Math.floor(self.progress * PRODUCT_CATEGORIES.length)));
                    },
                  },
                });
                shelfTL.to(shelfObj, { frame: shelfSeq.count - 1, ease: 'none', duration: 1 });
                shelfSTRef.current = shelfTL.scrollTrigger ?? null;

                const diveObj = { frame: 0 };
                const diveTL = gsap.timeline({
                  scrollTrigger: {
                    trigger: '#penutup',
                    pin: '#dive-pin',
                    start: 'top top',
                    end: '+=2000',
                    scrub: 0.65,
                    onUpdate: () => diveSeq.draw(diveObj.frame),
                  },
                });
                diveTL
                  .to(diveObj, { frame: diveSeq.count - 1, ease: 'none', duration: 0.74 }, 0)
                  .to('#dive-copy', { opacity: 1, y: 0, ease: 'power3.out', duration: 0.36 }, 0.58);

                return () => {
                  shelfSTRef.current = null;
                };
              });

              mm.add('(max-width: 900px)', () => {
                shelfSeq.draw(Math.round(shelfSeq.count * 0.25));
                if (shelfFillRef.current) shelfFillRef.current.style.width = '20%';
                diveSeq.draw(diveSeq.count - 1);
                gsap.set('#dive-copy', { opacity: 1, y: 0 });
              });

              gsap.from('.srv-card', {
                y: 50,
                opacity: 0,
                duration: 0.75,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.services-grid', start: 'top 85%' },
              });

              const statState = { gerai: 9368, prov: 13, emp: 77386 };
              gsap.to(statState, {
                gerai: 22859,
                prov: 38,
                emp: 188632,
                ease: 'none',
                scrollTrigger: {
                  trigger: '#jaringan',
                  start: 'top 80%',
                  end: 'bottom 45%',
                  scrub: 0.5,
                  onUpdate: () => {
                    if (statGeraiRef.current) statGeraiRef.current.textContent = '+' + Math.round(statState.gerai).toLocaleString('id-ID');
                    if (statProvRef.current) statProvRef.current.textContent = '+' + Math.round(statState.prov).toLocaleString('id-ID');
                    if (statEmpRef.current) statEmpRef.current.textContent = '+' + Math.round(statState.emp).toLocaleString('id-ID');
                  },
                },
              });
            });
          }
        };
        seq.imgs[i] = img;
      });
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(heroRaf);
      gsapCtx?.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      window.removeEventListener('pointermove', onPointerMove);
      seqs.forEach((s) => window.removeEventListener('resize', s.resize));
    };
  }, []);

  const jumpToCategory = (index: number) => {
    shelfJumpRef.current?.(index);
  };

  const navigateSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {!ready && (
        <div ref={preloaderRef} className="preloader" aria-live="polite">
          <div className="preloader-box">
            <img src="/logo.png" alt="Indomaret" className="preloader-logo" />
            <div className="pre-bar">
              <div className="pre-fill" style={{ width: `${loadPct}%` }} />
            </div>
            <span className="pre-pct">{loadPct}%</span>
          </div>
        </div>
      )}

      <div className="top-progress" aria-hidden="true">
        <div ref={progressRef} className="top-progress-fill" />
      </div>

      <Navbar
        scrolled={scrolled}
        onNavigateSection={navigateSection}
        onOpenLocation={() => setLocModalOpen(true)}
      />

      <main>
        <section id="hero" className="hero">
          <div className="hero-media">
            <canvas ref={heroCanvasRef} className="media-canvas" aria-label="Diorama 3D isometrik Indomaret saat senja" />
            <div className="hero-scrim" aria-hidden="true" />
          </div>

          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="line"><span>Selalu Ada,</span></span>
              <span className="line"><span>Selalu Dekat.</span></span>
            </h1>
            <p className="hero-sub">
              Di setiap sudut kota dan lingkungan Anda, Indomaret hadir menghadirkan kemudahan belanja harian yang modern, cepat, dan terpercaya.
            </p>
          </div>

          <div className="hero-scroll-cue">
            <span>Gulir ke bawah</span>
            <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </section>

        <section id="produk" className="shelf-track">
          <div id="shelf-pin" className="shelf-pin">
            <div className="container shelf-layout">
              <div className="shelf-card">
                <span className="eyebrow">PRODUK KAMI</span>
                <h2 className="sec-title">Apapun yang<br />Kamu Butuhkan.</h2>
                <p className="sec-desc">
                  Ribuan produk pilihan tersusun rapi di setiap rak gerai — dari kebutuhan rumah tangga, camilan favorit, hingga minuman dingin.
                </p>

                <ul className="cat-list">
                  {PRODUCT_CATEGORIES.map((cat, idx) => (
                    <li
                      key={cat.code}
                      className={`cat-item${activeCat === idx ? ' is-active' : ''}`}
                      onClick={() => jumpToCategory(idx)}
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
                  <div ref={shelfFillRef} className="shelf-progress-fill" />
                </div>
              </div>

              <div className="shelf-stage">
                <canvas ref={shelfCanvasRef} className="media-canvas" aria-label="Animasi rak Indomaret terisi produk saat di-scroll" />
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="services-section">
          <div className="container">
            <div className="center-head">
              <span className="eyebrow">LAYANAN KAMI</span>
              <h2 className="sec-title">Bukan Sekadar Toko.</h2>
              <p className="sec-desc">
                Ekosistem layanan digital terintegrasi untuk belanja online, pembayaran non-tunai, poin loyalitas, hingga pengiriman paket.
              </p>
            </div>
            <ServiceCards />
          </div>
        </section>

        <section id="jaringan" className="stats-section">
          <IndonesiaNetworkMap />

          <div className="container stats-content">
            <p className="stats-lead">
              Dengan jaringan logistik terpadu di seluruh nusantara, PT Indomarco Prismatama menjangkau jutaan keluarga Indonesia setiap harinya.
            </p>
            <div className="stats-row">
              <div className="stat-col">
                <span ref={statGeraiRef} className="stat-num">+9.368</span>
                <span className="stat-lbl">Gerai</span>
              </div>
              <div className="stat-col">
                <span ref={statProvRef} className="stat-num">+13</span>
                <span className="stat-lbl">Provinsi</span>
              </div>
              <div className="stat-col">
                <span ref={statEmpRef} className="stat-num">+77.386</span>
                <span className="stat-lbl">Karyawan</span>
              </div>
            </div>
          </div>
        </section>

        <section id="penutup" className="dive-track">
          <div id="dive-pin" className="dive-pin">
            <canvas ref={diveCanvasRef} className="media-canvas" aria-label="Kamera terbang masuk ke fasad depan Indomaret" />
            <div className="dive-scrim" aria-hidden="true" />

            <div id="dive-copy" className="dive-copy">
              <h2>Ini Toko<br />Indonesia.</h2>
              <p>Dari kota besar hingga sudut lingkungan, selalu siap melayani dengan hangat kapan saja Anda butuhkan.</p>
              <div className="dive-actions">
                <button type="button" className="btn-cta btn-lg" onClick={() => setLocModalOpen(true)}>
                  Temukan Toko Terdekat →
                </button>
                <button type="button" className="btn-glass btn-lg" onClick={() => setAppModalOpen(true)}>
                  Download App
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <LocationModal open={locModalOpen} onClose={() => setLocModalOpen(false)} />

      {appModalOpen && (
        <div className="app-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="download-app-title" onClick={() => setAppModalOpen(false)}>
          <div className="app-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="app-modal-head">
              <h3 id="download-app-title">Download Aplikasi Indomaret</h3>
              <button type="button" className="modal-x" onClick={() => setAppModalOpen(false)} aria-label="Tutup">✕</button>
            </div>
            <div className="app-modal-list">
              {INDOMARET_APPS.map((app) => (
                <div key={app.id} className="app-download-row">
                  <div>
                    <strong>{app.name}</strong>
                    <small>{app.tagline}</small>
                  </div>
                  <div className="app-store-btns">
                    <a href={app.playUrl} target="_blank" rel="noopener noreferrer" className="store-dl-btn">
                      Google Play
                    </a>
                    <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" className="store-dl-btn store-dl-ios">
                      App Store
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
