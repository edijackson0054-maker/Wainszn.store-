import { MessageCircle } from 'lucide-react';
import { PAYCOM_ACCOUNT, SOCIAL_LINKS, WHATSAPP_DISPLAY } from '../data/catalog';

export function Footer() {
  return (
    <footer className="bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-zinc-800/80">
          <div className="space-y-2 max-w-lg">
            <span className="font-display text-3xl font-extrabold text-white tracking-tight block">
              WainSzn
            </span>
            <p className="text-sm sm:text-base text-zinc-300">
              WainSzn: Walk As Individuals Naturally. It&apos;s your season to be you.
            </p>
            <p className="font-mono text-xs text-zinc-400 tabular-nums pt-1">
              WhatsApp: {WHATSAPP_DISPLAY} · {PAYCOM_ACCOUNT.bankName}: {PAYCOM_ACCOUNT.accountNumber}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#121215] border border-zinc-800 text-sm font-semibold text-zinc-200 hover:text-[#A3FF12] hover:border-zinc-600 transition-colors whitespace-nowrap"
            >
              TikTok ✦ 𝖜𝖆𝖎𝖓𝖘𝖟𝖓 ✦
            </a>

            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#121215] border border-zinc-800 text-sm font-semibold text-zinc-200 hover:text-[#A3FF12] hover:border-zinc-600 transition-colors whitespace-nowrap"
            >
              X (Twitter)
            </a>

            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#A3FF12] text-[#09090B] text-sm font-bold hover:bg-[#b5ff3b] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} WainSzn. Walk As You Be.</p>
          <p>Lagos · Abuja · Port Harcourt · Nigeria-Wide</p>
        </div>
      </div>
    </footer>
  );
}
