import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/catalog';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="border-b border-zinc-800/80 bg-[#0C0C0F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-medium text-zinc-400 tracking-wide">
            Quick Answers
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-zinc-800 border-y border-zinc-800">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] rounded-lg"
                >
                  <span className="text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#A3FF12]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 pr-8 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
