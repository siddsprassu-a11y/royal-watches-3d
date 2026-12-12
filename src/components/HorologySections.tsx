import React, { useState } from 'react';
import { EXPLODED_COMPONENTS, SPECIFICATIONS } from '../data/watchStory';

interface HorologySectionsProps {
  onDiscoverClick: () => void;
}

const COLLECTION_PIECES = [
  {
    ref: 'RW-01',
    name: 'Sovereign Tourbillon Skeleton',
    material: 'Forged Obsidian Carbon · 18k Champagne Gold',
    detail: 'Flying tourbillon, twin balance wheels, 39 ruby bearings.',
    edition: '12 Pieces',
  },
  {
    ref: 'RW-02',
    name: 'Obsidian Perpetual',
    material: 'Grade 5 Blackened Titanium · Gold Bridges',
    detail: 'Openworked perpetual calendar calibrated through 2100.',
    edition: '8 Pieces',
  },
  {
    ref: 'RW-03',
    name: 'Nocturne Dual-Balance',
    material: 'Micro-Blasted Ceramic · Rose-Champagne Gold',
    detail: 'Dual-resonance oscillators with 72-hour twin-barrel reserve.',
    edition: '5 Pieces',
  },
];

export const HorologySections: React.FC<HorologySectionsProps> = ({ onDiscoverClick }) => {
  const [activeLayer, setActiveLayer] = useState(EXPLODED_COMPONENTS[0]);

  return (
    <div className="relative bg-[#030303]/82 text-white/90 backdrop-blur-[2px]">
      <div className="gold-hairline mx-auto max-w-[1400px]" />

      {/* COLLECTION */}
      <section id="collection" className="mx-auto max-w-[1280px] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9A45C]">
            The Collection
          </p>
          <h2 className="text-3xl font-light tracking-[-0.02em] text-white/90 sm:text-4xl lg:text-5xl">
            Rare by design. Unmistakable in presence.
          </h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-white/60 sm:text-base">
            Each Royal Watches creation is assembled by a single master watchmaker over four months in Geneva,
            uniting forged obsidian architecture with hand-finished champagne gold.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {COLLECTION_PIECES.map((piece) => (
            <article
              key={piece.ref}
              className="group flex flex-col justify-between border border-white/[0.06] bg-[#080706] p-8 transition-colors duration-500 hover:border-[#C9A45C]/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.24em] uppercase text-[#C9A45C]">
                    Ref. {piece.ref}
                  </span>
                  <span className="text-[11px] tracking-[0.16em] uppercase text-white/40">
                    {piece.edition}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-light tracking-[-0.01em] text-white/90">
                  {piece.name}
                </h3>
                <p className="mt-2 text-xs tracking-[0.06em] text-[#E2C27A]/80">{piece.material}</p>
                <p className="mt-4 text-sm font-light leading-relaxed text-white/60">{piece.detail}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.05]">
                <button
                  type="button"
                  onClick={onDiscoverClick}
                  className="cursor-pointer text-[11px] font-medium tracking-[0.2em] uppercase text-white/75 transition-colors duration-300 group-hover:text-[#E2C27A]"
                >
                  Request Private Viewing →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="gold-hairline mx-auto max-w-[1400px]" />

      {/* MOVEMENT ARCHITECTURE */}
      <section id="movement" className="mx-auto max-w-[1280px] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9A45C]">
              Calibre RW-01 · Axial Anatomy
            </p>
            <h2 className="text-3xl font-light tracking-[-0.02em] text-white/90 sm:text-4xl lg:text-5xl">
              Thirteen layers of surgical equilibrium.
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-white/60">
            Select any layer along the central axis to inspect the materials and horological purpose
            revealed during the exploded sequence.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Interactive Axial Component List */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-2">
            {EXPLODED_COMPONENTS.map((comp) => {
              const isSelected = activeLayer.order === comp.order;
              return (
                <button
                  key={comp.order}
                  type="button"
                  onClick={() => setActiveLayer(comp)}
                  className={`cursor-pointer flex items-center justify-between border px-4 py-3.5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#C9A45C]/60 bg-[#C9A45C]/10 text-white'
                      : 'border-white/[0.06] bg-[#080706] text-white/60 hover:border-white/15 hover:text-white/85'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[10px] tracking-[0.2em] text-[#C9A45C]/80">
                      {String(comp.order).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-normal tracking-[0.06em] sm:text-sm">
                      {comp.name}
                    </span>
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#E2C27A]' : 'bg-white/15'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Selected Layer Detail Panel */}
          <div className="flex flex-col justify-between border border-white/[0.08] bg-[#080706] p-8 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] tracking-[0.26em] uppercase text-[#C9A45C]">
                  Layer {String(activeLayer.order).padStart(2, '0')} of 13
                </span>
                <span className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/45">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9B1B30]" />
                  Swiss Haute Horlogerie
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-light tracking-[-0.015em] text-white/95 sm:text-3xl">
                {activeLayer.name}
              </h3>

              <p className="mt-3 text-xs tracking-[0.12em] uppercase text-[#E2C27A]/85">
                {activeLayer.material}
              </p>

              <div className="my-7 h-[1px] w-16 bg-[#C9A45C]/40" />

              <p className="text-sm font-light leading-relaxed text-white/65 sm:text-base">
                {activeLayer.role}
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-white/[0.06] pt-6 text-[11px] tracking-[0.18em] uppercase text-white/40">
              <span>Axial Tolerance</span>
              <span className="text-white/75">± 0.002 mm</span>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-hairline mx-auto max-w-[1400px]" />

      {/* CRAFTSMANSHIP */}
      <section id="craftsmanship" className="mx-auto max-w-[1280px] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="mb-3 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9A45C]">
              Craftsmanship
            </p>
            <h2 className="text-3xl font-light tracking-[-0.02em] text-white/90 sm:text-4xl">
              420 hours of hand-finished silence.
            </h2>
            <p className="mt-5 font-serif text-xl italic leading-relaxed text-white/70">
              “A skeleton calibre leaves nowhere to hide. Every interior angle must be worthy of light.”
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
            <div className="border border-white/[0.06] bg-[#080706] p-7">
              <p className="text-2xl font-light text-[#E2C27A]">39</p>
              <p className="mt-1 flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B1B30]" />
                Ruby Jewels
              </p>
              <p className="mt-3 text-xs font-light leading-relaxed text-white/55">
                Synthetic corundum bearings seated in gold chatons to minimize pivot friction.
              </p>
            </div>

            <div className="border border-white/[0.06] bg-[#080706] p-7">
              <p className="text-2xl font-light text-[#E2C27A]">2 × 3Hz</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-white/75">
                Twin Balance
              </p>
              <p className="mt-3 text-xs font-light leading-relaxed text-white/55">
                Dual free-sprung oscillators engineered to average out gravitational variance.
              </p>
            </div>

            <div className="border border-white/[0.06] bg-[#080706] p-7">
              <p className="text-2xl font-light text-[#E2C27A]">72h</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-white/75">
                Power Reserve
              </p>
              <p className="mt-3 text-xs font-light leading-relaxed text-white/55">
                Coaxial twin mainspring barrels delivering steady isochronous amplitude.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-hairline mx-auto max-w-[1400px]" />

      {/* SPECIFICATIONS */}
      <section id="specifications" className="mx-auto max-w-[1280px] px-6 py-28 sm:px-10 lg:px-14 lg:py-36">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9A45C]">
            Specifications
          </p>
          <h2 className="text-3xl font-light tracking-[-0.02em] text-white/90 sm:text-4xl">
            RW-01 Sovereign Tourbillon
          </h2>
        </div>

        <div className="grid border-t border-white/[0.08] md:grid-cols-2">
          {SPECIFICATIONS.map((spec) => (
            <div
              key={spec.label}
              className="flex flex-col justify-between gap-1 border-b border-white/[0.06] py-5 pr-6 sm:flex-row sm:items-center"
            >
              <span className="text-[11px] tracking-[0.2em] uppercase text-white/45">
                {spec.label}
              </span>
              <span className="text-sm font-light text-white/85">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Closing Brand Statement */}
        <div className="mt-24 flex flex-col items-center text-center">
          <p className="font-serif text-2xl italic leading-relaxed text-white/80 sm:text-3xl">
            Luxury you can see. Engineering you can feel.
          </p>
          <p className="mt-2 text-xs tracking-[0.32em] uppercase text-[#C9A45C]">
            Time, revealed.
          </p>
          <button
            type="button"
            onClick={onDiscoverClick}
            className="mt-9 cursor-pointer border border-[#C9A45C]/70 bg-[#C9A45C]/12 px-9 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#E2C27A] transition-all duration-300 hover:border-[#E2C27A] hover:bg-[#C9A45C]/22"
          >
            Inquire for Private Allocation
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] bg-[#030303] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 text-[11px] tracking-[0.18em] uppercase text-white/35 sm:flex-row sm:px-10 lg:px-14">
          <span>Royal Watches · Geneva</span>
          <span>Sovereign Tourbillon Skeleton · Calibre RW-01</span>
        </div>
      </footer>
    </div>
  );
};
