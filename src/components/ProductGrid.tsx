import { useState } from 'react';
import { CreditCard, MessageCircle, Shirt } from 'lucide-react';
import {
  PRODUCTS,
  Product,
  ProductCategory,
  formatNaira,
} from '../data/catalog';

interface ProductGridProps {
  onSelectOrder: (product: Product, size: string) => void;
}

type CategoryFilter = 'All' | ProductCategory;

const FILTERS: CategoryFilter[] = ['All', 'Tops', 'Bottoms', 'Sets'];

export function ProductGrid({ onSelectOrder }: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.sizes.includes('L') ? 'L' : p.sizes[0]]))
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProducts =
    activeFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeFilter);

  const handleSizeChange = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  return (
    <section id="drop" className="border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-400 tracking-wide">
              Drop 01 · Official WainSzn Collection
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
              Shop The Current Drop
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="inline-flex items-center gap-1 p-1 bg-[#141418] border border-zinc-800 rounded-xl self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
                    isActive
                      ? 'bg-[#A3FF12] text-[#09090B]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleProducts.map((product) => {
            const currentSize = selectedSizes[product.id] ?? product.sizes[0];
            const isBroken = brokenImages[product.id];

            return (
              <article
                key={product.id}
                className="group flex flex-col rounded-2xl bg-[#121215] border border-zinc-800/90 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* 4:5 Fashion Product Image Container */}
                <div className="relative aspect-[4/5] w-full bg-[#18181D] overflow-hidden border-b border-zinc-800/80">
                  {!isBroken ? (
                    <img
                      src={product.image}
                      alt={product.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${product.imageClassName ?? 'object-center'}`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-zinc-900 to-zinc-950 text-zinc-400">
                      <Shirt className="w-9 h-9 text-[#A3FF12]" aria-hidden="true" />
                      <span className="font-display text-lg font-bold text-white text-center">
                        {product.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    {/* Clean unboxed metadata */}
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.fabricNote}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-semibold text-white leading-snug">
                        {product.name}
                      </h3>
                      <span className="font-mono text-base font-bold text-[#A3FF12] tabular-nums whitespace-nowrap shrink-0">
                        {formatNaira(product.priceNaira)}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {product.fitNote}
                    </p>
                  </div>

                  {/* Size Selector & Dual Checkout CTAs */}
                  <div className="space-y-4 pt-3 border-t border-zinc-800/70">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-zinc-400">
                        Size
                      </span>
                      <div className="flex items-center gap-1.5">
                        {product.sizes.map((size) => {
                          const selected = currentSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeChange(product.id, size)}
                              aria-pressed={selected}
                              className={`min-h-[36px] min-w-[36px] px-2.5 text-xs font-mono font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
                                selected
                                  ? 'bg-white text-[#09090B] border-white'
                                  : 'bg-zinc-900/70 text-zinc-300 border-zinc-700/80 hover:border-zinc-500'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectOrder(product, currentSize)}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 bg-[#A3FF12] text-[#09090B] font-bold text-xs sm:text-sm rounded-xl hover:bg-[#b5ff3b] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Order</span>
                      </button>

                      <a
                        href={product.paystackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2.5 bg-zinc-900 border border-zinc-700 text-zinc-100 font-semibold text-xs sm:text-sm rounded-xl hover:border-zinc-500 hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12]"
                      >
                        <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Paystack</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
