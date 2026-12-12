import React, { useEffect, useRef, useState } from 'react';
import { STORY_BEATS, StoryBeat } from '../data/watchStory';
import { luxuryAudio } from '../lib/luxuryAudio';

interface WatchScrollStageProps {
  onDiscoverClick: () => void;
}

const TOTAL_FRAMES = 152;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function mapScrollToFrame(progress: number, maxIndex: number): { frame: number; floatScale: number } {
  if (progress <= 0.7) {
    // 0% -> 70%: Assembled Hero -> Rotation -> Disassembly -> Full Explosion
    const t = clamp(progress / 0.7, 0, 1);
    return { frame: t * maxIndex, floatScale: 1 };
  }
  if (progress <= 0.82) {
    // 70% -> 82%: Peak Exploded Architecture suspended in space
    const t = (progress - 0.7) / 0.12;
    const breath = Math.sin(t * Math.PI) * 0.016;
    return { frame: maxIndex, floatScale: 1 + breath };
  }
  // 82% -> 100%: Graceful Reassembly -> Final Hero
  const t = clamp((progress - 0.82) / 0.18, 0, 1);
  // Smooth ease-in-out for reassembly
  const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return { frame: (1 - eased) * maxIndex, floatScale: 1 };
}

function getBeatOpacity(progress: number, [start, end]: [number, number]): { opacity: number; yOffset: number } {
  const fadeSpan = 0.035;
  if (progress < start - fadeSpan || progress > end + fadeSpan) {
    return { opacity: 0, yOffset: progress < start ? 18 : -14 };
  }
  if (progress < start) {
    const t = clamp((progress - (start - fadeSpan)) / fadeSpan, 0, 1);
    return { opacity: t, yOffset: (1 - t) * 18 };
  }
  if (progress > end) {
    // Keep final beat visible at 100%
    if (end >= 0.99) return { opacity: 1, yOffset: 0 };
    const t = clamp(1 - (progress - end) / fadeSpan, 0, 1);
    return { opacity: t, yOffset: (1 - t) * -14 };
  }
  return { opacity: 1, yOffset: 0 };
}

function getBeatPositionClasses(align: StoryBeat['align']): string {
  switch (align) {
    case 'bottom-left':
      return 'items-end justify-start pb-14 sm:pb-20 px-6 sm:px-12 lg:px-20 text-left';
    case 'left':
      return 'items-center justify-start px-6 sm:px-12 lg:px-20 text-left';
    case 'right':
      return 'items-center justify-end px-6 sm:px-12 lg:px-20 text-right';
    case 'center':
      return 'items-end justify-center pb-14 sm:pb-20 px-6 text-center';
  }
}

export const WatchScrollStage: React.FC<WatchScrollStageProps> = ({ onDiscoverClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  // Mutable refs for 60fps rAF loop without React re-render overhead
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetProgressRef = useRef(0);
  const smoothedFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const lastDrawnScaleRef = useRef(1);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const folder = isMobile ? '/seq/mobile' : '/seq/desktop';
    const step = isMobile ? 2 : 1;

    const frameIndices: number[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i += step) {
      frameIndices.push(i);
    }
    if (frameIndices[frameIndices.length - 1] !== TOTAL_FRAMES) {
      frameIndices.push(TOTAL_FRAMES);
    }

    const totalLoadedCount = frameIndices.length;
    framesRef.current = new Array(totalLoadedCount).fill(null);
    let cancelled = false;

    const loadFrame = (slotIdx: number, frameNumber: number): Promise<void> => {
      return new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        const padded = String(frameNumber).padStart(3, '0');
        img.src = `${folder}/frame-${padded}.webp?v=4`;
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[slotIdx] = img;
            if (slotIdx === 0) {
              setHeroReady(true);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });
    };

    // Progressive preloading: Hero first -> Keyframes -> Remaining frames in batches
    const preloadSequence = async () => {
      await loadFrame(0, frameIndices[0]);
      if (cancelled) return;

      const keySlots: number[] = [];
      for (let i = 4; i < totalLoadedCount; i += 6) {
        keySlots.push(i);
      }
      await Promise.all(keySlots.map((slot) => loadFrame(slot, frameIndices[slot])));

      const remainingSlots: number[] = [];
      for (let i = 1; i < totalLoadedCount; i++) {
        if (!framesRef.current[i]) {
          remainingSlots.push(i);
        }
      }

      const batchSize = 6;
      for (let i = 0; i < remainingSlots.length; i += batchSize) {
        if (cancelled) return;
        const batch = remainingSlots.slice(i, i + batchSize);
        await Promise.all(batch.map((slot) => loadFrame(slot, frameIndices[slot])));
      }
    };

    preloadSequence();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const p = clamp(-rect.top / scrollable, 0, 1);
      targetProgressRef.current = p;
      setScrollProgress(p);
      luxuryAudio.onScrollProgress(p);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnFrameRef.current = -1; // Force redraw on resize
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const findNearestLoadedFrame = (targetIdx: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      if (!frames.length) return null;
      if (frames[targetIdx]) return frames[targetIdx];
      for (let offset = 1; offset < frames.length; offset++) {
        if (targetIdx - offset >= 0 && frames[targetIdx - offset]) return frames[targetIdx - offset];
        if (targetIdx + offset < frames.length && frames[targetIdx + offset]) return frames[targetIdx + offset];
      }
      return null;
    };

    const drawFrame = (img: HTMLImageElement, floatScale: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, vw, vh);

      // Fit full watch (including complete lower strap & exploded width) cleanly inside the royal arch
      const baseScale = Math.min(vw / img.width, vh / img.height);
      const scale = baseScale * (vw < 768 ? 0.96 : 0.88) * floatScale;

      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const x = (vw - drawW) / 2;
      const y = (vh - drawH) / 2 - vh * 0.015;

      // Subtle 3D drop-shadow & warm radial separation behind the watch for optimal visibility
      ctx.save();
      const haloRad = Math.min(vw, vh) * 0.42;
      const halo = ctx.createRadialGradient(vw / 2, vh / 2, haloRad * 0.12, vw / 2, vh / 2, haloRad);
      halo.addColorStop(0, 'rgba(3, 3, 3, 0.52)');
      halo.addColorStop(0.55, 'rgba(3, 3, 3, 0.24)');
      halo.addColorStop(1, 'rgba(3, 3, 3, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, vw, vh);

      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 10;
      ctx.drawImage(img, x, y, drawW, drawH);
      ctx.restore();
    };

    const renderLoop = () => {
      const frames = framesRef.current;
      const maxIndex = Math.max(0, frames.length - 1);
      const { frame: targetFrame, floatScale } = mapScrollToFrame(targetProgressRef.current, maxIndex);

      if (prefersReducedMotion) {
        smoothedFrameRef.current = targetFrame;
      } else {
        smoothedFrameRef.current += (targetFrame - smoothedFrameRef.current) * 0.15;
      }

      const nearestIdx = clamp(Math.round(smoothedFrameRef.current), 0, maxIndex);
      const scaleChanged = Math.abs(floatScale - lastDrawnScaleRef.current) > 0.0005;

      if (nearestIdx !== lastDrawnFrameRef.current || scaleChanged || lastDrawnFrameRef.current === -1) {
        const img = findNearestLoadedFrame(nearestIdx);
        if (img) {
          drawFrame(img, floatScale);
          lastDrawnFrameRef.current = nearestIdx;
          lastDrawnScaleRef.current = floatScale;
        }
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Royal Watches Cinematic Showcase"
      className="relative h-[380vh] w-full bg-transparent"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-transparent">
        {/* Subtle ambient warm gold radial behind timepiece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(201,164,92,0.06)_0%,rgba(3,3,3,0)_58%)]"
        />

        {/* Scroll-linked Image Sequence Canvas masked over the royal background */}
        <canvas
          ref={canvasRef}
          className={`block h-full w-full transition-opacity duration-1000 ${
            heroReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle initial loading indicator while Frame 1 decodes */}
        {!heroReady && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#030303]">
            <span className="text-[11px] font-medium tracking-[0.34em] uppercase text-[#C9A45C]/80">
              Royal Watches
            </span>
            <div className="h-[1px] w-32 overflow-hidden bg-white/10">
              <div className="h-full w-1/2 animate-pulse bg-[#C9A45C]" />
            </div>
          </div>
        )}

        {/* Synchronized Scrollytelling Beats */}
        {STORY_BEATS.map((beat) => {
          const { opacity, yOffset } = getBeatOpacity(scrollProgress, beat.range);
          const isInteractive = beat.hasCtas && opacity > 0.35;

          return (
            <div
              key={beat.id}
              style={{
                opacity,
                transform: `translate3d(0, ${yOffset}px, 0)`,
              }}
              className={`pointer-events-none absolute inset-0 flex transition-none ${getBeatPositionClasses(
                beat.align
              )}`}
            >
              <div
                className={`max-w-xl ${
                  beat.align === 'center' ? 'mx-auto flex flex-col items-center' : ''
                }`}
              >
                <p className="mb-3 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9A45C]">
                  {beat.eyebrow}
                </p>

                <h1 className="editorial-shadow text-4xl font-light tracking-[-0.025em] text-white/92 sm:text-5xl lg:text-6xl">
                  {beat.headline}
                </h1>

                <p
                  className={`editorial-shadow mt-3.5 text-sm font-light leading-relaxed tracking-[0.02em] text-white/62 sm:text-base ${
                    beat.align === 'center' ? 'font-serif text-lg italic sm:text-xl text-white/70' : ''
                  }`}
                >
                  {beat.subcopy}
                </p>

                {beat.hasCtas && (
                  <div
                    className={`mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6 ${
                      isInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={onDiscoverClick}
                      className="cursor-pointer border border-[#C9A45C]/70 bg-[#C9A45C]/12 px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#E2C27A] backdrop-blur-md transition-all duration-300 hover:border-[#E2C27A] hover:bg-[#C9A45C]/22"
                    >
                      Discover the Timepiece
                    </button>
                    <a
                      href="#movement"
                      className="border border-white/15 bg-[#030303]/60 px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-white/80 backdrop-blur-md transition-all duration-300 hover:border-[#C9A45C]/50 hover:text-white"
                    >
                      Explore the Movement
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Minimal Scroll Progress Rail (Right Edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex"
        >
          <span className="text-[9px] tracking-[0.22em] text-white/35">
            {String(Math.round(scrollProgress * 100)).padStart(2, '0')}
          </span>
          <div className="relative h-28 w-[1px] bg-white/10">
            <div
              style={{ height: `${Math.max(4, scrollProgress * 100)}%` }}
              className="w-full bg-gradient-to-b from-[#C9A45C]/40 to-[#E2C27A]"
            />
          </div>
        </div>

        {/* Gentle Scroll Cue on Initial Load */}
        <div
          aria-hidden="true"
          style={{ opacity: clamp(1 - scrollProgress / 0.04, 0, 1) }}
          className="pointer-events-none absolute bottom-7 right-8 hidden items-center gap-3 sm:flex"
        >
          <span className="text-[10px] tracking-[0.26em] uppercase text-white/45">
            Scroll to Reveal
          </span>
          <span className="h-[1px] w-8 bg-[#C9A45C]/50" />
        </div>
      </div>
    </section>
  );
};
