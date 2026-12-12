import React, { useEffect, useRef, useState } from 'react';

function getPhaseLabel(progress: number): string {
  if (progress < 0.15) return 'I · Assembled Hero';
  if (progress < 0.4) return 'II · Three-Quarter Rotation';
  if (progress < 0.65) return 'III · Mechanical Reveal';
  if (progress < 0.85) return 'IV · Exploded Architecture';
  return 'V · Sovereign Reassembly';
}

/**
 * Intricate Art-Deco & Haute Horlogerie SVG Corner Medallion
 * Multi-layered beveled champagne gold, warm bronze, tourbillon arcs,
 * micro-engraved ticks, and a faceted ruby jewel bearing.
 */
const CornerMedallion: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    aria-hidden="true"
    className={`h-14 w-14 sm:h-20 sm:w-20 ${className}`}
  >
    {/* Deep titanium chamfer backing */}
    <path d="M1 80V18L18 1H80" stroke="#1E1B16" strokeWidth="4" />
    {/* Outer polished champagne gold bevel */}
    <path d="M2 78V18L18 2H78" stroke="#C9A45C" strokeOpacity="0.82" strokeWidth="1.15" />
    {/* Stepped Art-Deco geometric inner frame */}
    <path d="M7 68V22L22 7H68" stroke="#E2C27A" strokeOpacity="0.45" strokeWidth="0.75" />
    <path d="M12 56V26L26 12H56" stroke="#8C6B35" strokeOpacity="0.55" strokeWidth="0.65" />

    {/* Concentric tourbillon-inspired arc */}
    <path d="M18 38A20 20 0 0 1 38 18" stroke="#C9A45C" strokeOpacity="0.55" strokeWidth="0.75" />
    <path d="M23 36A13 13 0 0 1 36 23" stroke="#E2C27A" strokeOpacity="0.35" strokeWidth="0.6" />

    {/* Micro-engraved horological calibration ticks */}
    <line x1="30" y1="2" x2="30" y2="7" stroke="#E2C27A" strokeOpacity="0.65" strokeWidth="0.75" />
    <line x1="38" y1="2" x2="38" y2="5.5" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="0.65" />
    <line x1="46" y1="2" x2="46" y2="7" stroke="#E2C27A" strokeOpacity="0.55" strokeWidth="0.75" />
    <line x1="54" y1="2" x2="54" y2="5" stroke="#C9A45C" strokeOpacity="0.35" strokeWidth="0.65" />

    <line x1="2" y1="30" x2="7" y2="30" stroke="#E2C27A" strokeOpacity="0.65" strokeWidth="0.75" />
    <line x1="2" y1="38" x2="5.5" y2="38" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="0.65" />
    <line x1="2" y1="46" x2="7" y2="46" stroke="#E2C27A" strokeOpacity="0.55" strokeWidth="0.75" />
    <line x1="2" y1="54" x2="5" y2="54" stroke="#C9A45C" strokeOpacity="0.35" strokeWidth="0.65" />

    {/* Gold diamond filigree accent */}
    <path d="M18 14L21 18L18 22L15 18Z" stroke="#E2C27A" strokeOpacity="0.75" strokeWidth="0.75" fill="#080706" />

    {/* Synthetic ruby jewel bearing in gold chaton */}
    <circle cx="18" cy="18" r="4.2" stroke="#C9A45C" strokeOpacity="0.65" strokeWidth="0.7" fill="#080706" />
    <circle cx="18" cy="18" r="2.1" fill="#9B1B30" />
    <circle cx="17.3" cy="17.3" r="0.6" fill="#E2C27A" fillOpacity="0.8" />
  </svg>
);

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
}

const SPARKLE_COLORS = ['#E2C27A', '#C9A45C', '#F2DC9F', '#B38842'];

export const LuxuryFrame: React.FC = () => {
  const [stageProgress, setStageProgress] = useState(0);
  const [pageProgress, setPageProgress] = useState(0);
  const sparkleCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const stage = document.getElementById('top');
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const scrollable = stage.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.max(0, Math.min(1, -rect.top / scrollable));
          setStageProgress(p);
        }
      }
      const docScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (docScrollable > 0) {
        setPageProgress(Math.max(0, Math.min(1, window.scrollY / docScrollable)));
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Moving small gold sparkles particle system (pauses when tab is hidden or reduced-motion)
  useEffect(() => {
    const canvas = sparkleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const createParticle = (randomY = true): SparkleParticle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.16 + Math.random() * 0.36), // Gentle upward drift
      radius: 0.7 + Math.random() * 1.45,
      baseAlpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
    });

    const particleCount = width < 768 ? 28 : 56;
    const particles: SparkleParticle[] = Array.from({ length: particleCount }, () => createParticle(true));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion && !document.hidden) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkleSpeed;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        const alpha = p.baseAlpha * twinkle;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        // Soft golden halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * 0.16;
        ctx.fill();

        // Crisp sparkle core
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Delicate 4-point star glint on brighter sparkles
        if (p.radius > 1.45 && twinkle > 0.72) {
          ctx.strokeStyle = '#F7E7B8';
          ctx.lineWidth = 0.55;
          ctx.globalAlpha = alpha * 0.75;
          const arm = p.radius * 3.4;
          ctx.beginPath();
          ctx.moveTo(p.x - arm, p.y);
          ctx.lineTo(p.x + arm, p.y);
          ctx.moveTo(p.x, p.y - arm);
          ctx.lineTo(p.x, p.y + arm);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawParticles);
      }
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const degrees = Math.round(stageProgress * 360);

  return (
    <>
      {/* Luxurious Royal Arch, Columns & Obsidian-Gold Scroll-Reactive Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030303]"
      >
        {/* User's Uploaded Royalty Arch, Columns, Mountain & Velvet Pedestal Background */}
        <img
          src="/royal-bg.jpg?v=3"
          alt=""
          style={{
            transform: `scale(${1.02 + stageProgress * 0.05})`,
          }}
          className="h-full w-full object-cover object-center opacity-100 transition-transform duration-300 ease-out"
        />

        {/* Subtle warm vignette only at extreme edges so columns, arch, mountain & pedestal shine vividly */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_50%,transparent_45%,rgba(3,3,3,0.45)_100%)]" />

        {/* Top-left warm champagne gold aura */}
        <div
          style={{
            transform: `translate3d(${stageProgress * 12}%, ${stageProgress * 9}%, 0)`,
          }}
          className="absolute -left-1/4 -top-1/4 h-[80vh] w-[80vw] rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.11)_0%,rgba(140,104,45,0.03)_42%,transparent_72%)] transition-transform duration-300 ease-out"
        />
        {/* Bottom-right deep bronze & gold reflection */}
        <div
          style={{
            transform: `translate3d(${-stageProgress * 12}%, ${-stageProgress * 9}%, 0)`,
          }}
          className="absolute -bottom-1/4 -right-1/4 h-[85vh] w-[85vw] rounded-full bg-[radial-gradient(circle,rgba(226,194,122,0.095)_0%,rgba(140,104,45,0.03)_45%,transparent_74%)] transition-transform duration-300 ease-out"
        />

        {/* Subtle darken below the scrollytelling stage so editorial sections remain crisp */}
        <div
          style={{
            opacity: Math.max(0, Math.min(0.72, (pageProgress - 0.55) * 1.8)),
          }}
          className="absolute inset-0 bg-[#030303] transition-opacity duration-300"
        />
      </div>

      {/* Moving Small Gold Sparkles Layer */}
      <canvas
        ref={sparkleCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />

      {/* Multi-Layered Architectural Haute Horlogerie Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-2 z-40 sm:inset-3.5 lg:inset-4"
      >
        {/* Layer 1: Brushed Deep Black Titanium Outer Bezel */}
        <div className="absolute inset-0 border-[3px] border-[#110F0C] shadow-[inset_0_0_60px_rgba(0,0,0,0.9)]" />

        {/* Layer 2: Precision-Machined Champagne Gold Outer Hairline */}
        <div className="absolute inset-0 border border-[#C9A45C]/35" />

        {/* Layer 3: Recessed Warm Bronze Concentric Inner Border */}
        <div className="absolute inset-[6px] border border-[#8C6B35]/28" />

        {/* Layer 4: Ultra-Fine Illuminated Gold Inner Filigree */}
        <div className="absolute inset-[10px] border border-[#E2C27A]/12" />

        {/* Slow-Moving Golden Light Sweeps along Top & Bottom Bevels */}
        <div className="absolute left-16 right-16 top-0 h-[1.5px] overflow-hidden">
          <div className="animate-gold-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#E2C27A]/75 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-16 right-16 h-[1.5px] overflow-hidden">
          <div className="animate-gold-sweep-delayed h-full w-1/3 bg-gradient-to-r from-transparent via-[#C9A45C]/70 to-transparent" />
        </div>

        {/* Four Intricate Art-Deco Mechanical Corner Medallions */}
        <CornerMedallion className="absolute -left-0.5 -top-0.5" />
        <CornerMedallion className="absolute -right-0.5 -top-0.5 rotate-90" />
        <CornerMedallion className="absolute -bottom-0.5 -right-0.5 rotate-180" />
        <CornerMedallion className="absolute -bottom-0.5 -left-0.5 -rotate-90" />

        {/* Subtle Cardinal Gold Index Markers */}
        <div className="absolute left-0 top-1/2 h-10 w-[2px] -translate-y-1/2 bg-gradient-to-b from-transparent via-[#C9A45C]/45 to-transparent" />
        <div className="absolute right-0 top-1/2 h-10 w-[2px] -translate-y-1/2 bg-gradient-to-b from-transparent via-[#C9A45C]/45 to-transparent" />

        {/* Top-Center Engraved Cartouche */}
        <div
          style={{ opacity: pageProgress > 0.02 ? 0.65 : 0.92 }}
          className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 border border-[#C9A45C]/30 bg-[#050403] px-4 py-0.5 transition-opacity duration-500"
        >
          <span className="h-1 w-1 rotate-45 bg-[#C9A45C]" />
          <span className="text-[9px] font-medium tracking-[0.28em] uppercase text-[#E2C27A]/85 whitespace-nowrap">
            Royal Watches · Genève
          </span>
          <span className="h-1 w-1 rotate-45 bg-[#C9A45C]" />
        </div>

        {/* Bottom-Center Scroll-Linked Phase & Azimuth Readout */}
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 items-center gap-3 border border-[#C9A45C]/30 bg-[#050403] px-4 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9B1B30]" />
          <span className="text-[9px] font-medium tracking-[0.24em] uppercase text-[#E2C27A]/90 whitespace-nowrap">
            {getPhaseLabel(stageProgress)}
          </span>
          <span className="hidden h-2.5 w-[1px] bg-[#C9A45C]/35 sm:inline-block" />
          <span className="hidden text-[9px] tracking-[0.2em] text-white/50 sm:inline-block">
            {String(degrees).padStart(3, '0')}°
          </span>
        </div>

        {/* Bottom Frame Gold Progress Line */}
        <div className="absolute bottom-[6px] left-16 right-16 h-[1px] overflow-hidden">
          <div
            style={{ width: `${Math.max(2, pageProgress * 100)}%` }}
            className="h-full bg-gradient-to-r from-[#C9A45C]/30 via-[#E2C27A]/85 to-[#C9A45C]/30 transition-all duration-150"
          />
        </div>
      </div>
    </>
  );
};
