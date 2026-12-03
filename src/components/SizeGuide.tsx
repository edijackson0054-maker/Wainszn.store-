import { useState } from 'react';
import { BOTTOMS_SIZE_CHART, TOPS_SIZE_CHART } from '../data/catalog';

type SizeTab = 'tops' | 'bottoms';
type Unit = 'cm' | 'in';

export function SizeGuide() {
  const [tab, setTab] = useState<SizeTab>('tops');
  const [unit, setUnit] = useState<Unit>('cm');

  const rows = tab === 'tops' ? TOPS_SIZE_CHART : BOTTOMS_SIZE_CHART;
  const secondColHeader = tab === 'tops' ? 'Chest' : 'Waist';

  return (
    <section id="sizing" className="border-b border-zinc-800/80 bg-[#0C0C0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Intro & toggles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-zinc-400 tracking-wide">
                Unisex Streetwear Fit
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
                Size Guide
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-md">
              All WainSzn tops run a relaxed boxy Naija streetwear cut. Pick your normal size for that clean drape, or size up if you want extra oversized movement.
            </p>

            {/* Garment category toggle */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex p-1 bg-[#141418] border border-zinc-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setTab('tops')}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    tab === 'tops'
                      ? 'bg-[#A3FF12] text-[#09090B]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Tops &amp; Hoodies
                </button>
                <button
                  type="button"
                  onClick={() => setTab('bottoms')}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    tab === 'bottoms'
                      ? 'bg-[#A3FF12] text-[#09090B]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Cargos &amp; Shorts
                </button>
              </div>

              {/* Unit toggle */}
              <div className="inline-flex p-1 bg-[#141418] border border-zinc-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setUnit('cm')}
                  className={`min-h-[40px] px-3 py-2 text-xs font-mono font-semibold rounded-lg transition-colors ${
                    unit === 'cm'
                      ? 'bg-zinc-100 text-[#09090B]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  CM
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('in')}
                  className={`min-h-[40px] px-3 py-2 text-xs font-mono font-semibold rounded-lg transition-colors ${
                    unit === 'in'
                      ? 'bg-zinc-100 text-[#09090B]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  IN
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Clean tabular measurement table */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#121215] border border-zinc-800 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#17171B] text-xs font-semibold text-zinc-400">
                    <th className="py-3.5 px-4 sm:px-6">Size</th>
                    <th className="py-3.5 px-4 sm:px-6">{secondColHeader}</th>
                    <th className="py-3.5 px-4 sm:px-6">Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 font-mono text-sm tabular-nums">
                  {rows.map((row) => (
                    <tr key={row.size} className="hover:bg-zinc-900/50 transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-[#A3FF12]">
                        {row.size}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-zinc-200">
                        {unit === 'cm' ? row.chestOrWaistCm : row.chestOrWaistIn}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-zinc-200">
                        {unit === 'cm' ? row.lengthCm : row.lengthIn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
