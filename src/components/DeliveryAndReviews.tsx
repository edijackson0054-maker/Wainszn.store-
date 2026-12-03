import { Truck } from 'lucide-react';
import { CUSTOMER_REVIEWS, DELIVERY_ZONES } from '../data/catalog';

export function DeliveryAndReviews() {
  return (
    <section id="delivery" className="border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
        {/* Nigeria-Wide Delivery Info */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-zinc-400 tracking-wide">
                Nationwide Shipping
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
                Nigeria-Wide Delivery
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 text-sm text-zinc-300">
              <Truck className="w-4 h-4 text-[#A3FF12] shrink-0" aria-hidden="true" />
              <span>Same-day dispatch on Lagos orders confirmed before 12pm</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.region}
                className="p-6 rounded-2xl bg-[#121215] border border-zinc-800/90 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      {zone.region}
                    </h3>
                    <span className="font-mono text-sm font-bold text-[#A3FF12] tabular-nums whitespace-nowrap shrink-0">
                      {zone.fee}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-zinc-300 tabular-nums">
                    {zone.timeline}
                  </p>
                </div>

                <p className="text-sm text-zinc-400 pt-3 border-t border-zinc-800/70">
                  {zone.method}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews */}
        <div id="reviews" className="pt-12 border-t border-zinc-800/80 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-400 tracking-wide">
              Community Proof
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
              Word On The Street
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="p-6 rounded-2xl bg-[#121215] border border-zinc-800/90 flex flex-col justify-between gap-5"
              >
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <footer className="pt-4 border-t border-zinc-800/70 space-y-1">
                  <p className="text-sm font-semibold text-white">
                    {review.name}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {review.location} · {review.item}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
