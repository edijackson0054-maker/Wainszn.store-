import { motion, useReducedMotion } from 'motion/react';

const WAIN_LETTERS = [
  { letter: 'W', word: 'Walk' },
  { letter: 'A', word: 'As' },
  { letter: 'I', word: 'Individuals' },
  { letter: 'N', word: 'Naturally' },
];

export function BrandStory() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="story" className="border-b border-zinc-800/80 bg-[#0C0C0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Stacked animated W-A-I-N letters */}
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-medium text-zinc-400 tracking-wide mb-4">
              What W-A-I-N Stands For
            </p>
            <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              {WAIN_LETTERS.map((entry, index) => (
                <motion.div
                  key={entry.letter}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-4 sm:py-5 flex items-baseline gap-5 sm:gap-7"
                >
                  <span className="font-display text-6xl sm:text-7xl font-extrabold text-[#A3FF12] leading-none w-14 sm:w-16 shrink-0">
                    {entry.letter}
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    - {entry.word}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Exact Brand Story Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
                The WainSzn Story
              </h2>
              <p className="text-lg sm:text-xl font-semibold text-zinc-200">
                WainSzn isn&apos;t just a name. It&apos;s a way of living.
              </p>
            </div>

            <div className="pt-2 space-y-5 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Walk As Individuals Naturally.
              </p>

              <p>
                We started WainSzn because we&apos;re tired of everybody dressing, talking, and moving the same way. Na your own style be your own style. No copy, no pressure, no forcing am.
              </p>

              <p>
                SZN means season. This is your season to be yourself. To step out in what feels like you, and own am.
              </p>
            </div>

            <div className="pt-6 border-t border-zinc-800/80">
              <p className="text-base sm:text-lg font-semibold text-white">
                <span className="text-[#A3FF12]">What we stand for:</span> Be you. Stay real. Walk proud.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
