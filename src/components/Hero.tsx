import { ArrowDownRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Brand identity, tagline, and primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-sm font-medium text-zinc-400 tracking-wide">
                Lagos Streetwear Drop 01 · Nigeria-Wide Dispatch
              </p>

              <div className="space-y-3">
                <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-[0.92]">
                  WainSzn
                </h1>
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#A3FF12] tracking-tight text-balance">
                  Walk As You Be.
                </p>
              </div>

              <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                Heavyweight washed cotton, ripstop cargos, and boxy silhouettes built for Naija streets. No copy, no pressure — just clean fits made to move how you move.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <a
                href="#drop"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 bg-[#A3FF12] text-[#09090B] font-bold text-sm tracking-wide rounded-xl hover:bg-[#b6ff40] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Shop Now</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#story"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 border border-zinc-700 text-zinc-100 font-semibold text-sm rounded-xl hover:border-zinc-500 hover:bg-zinc-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12]"
              >
                Read Our Story
              </a>
            </div>
          </div>

          {/* Right column: Editorial lookbook card matching column height */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] sm:min-h-[440px] rounded-2xl overflow-hidden bg-[#121215] border border-zinc-800">
              <img
                src="/assets/aistudio/535807105_1794527322630664_76e7aa68.jpeg"
                alt="WainSzn Panelled Moto Denim rooftop lookbook shot"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_75%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-300">
                    Featured Drop · Panelled Moto Denim
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-0.5">
                    Walk As Individuals Naturally
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-[#A3FF12] tabular-nums whitespace-nowrap shrink-0">
                  ₦65,000
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
