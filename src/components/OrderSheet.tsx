import { useEffect, useState } from 'react';
import { Check, Copy, CreditCard, MessageCircle, X } from 'lucide-react';
import {
  PAYCOM_ACCOUNT,
  Product,
  buildWhatsAppOrderUrl,
  formatNaira,
} from '../data/catalog';

interface OrderSheetProps {
  product: Product | null;
  initialSize: string;
  onClose: () => void;
}

export function OrderSheet({ product, initialSize, onClose }: OrderSheetProps) {
  const [size, setSize] = useState(initialSize);
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  useEffect(() => {
    setSize(initialSize);
    setCopied(false);
    setCopiedAccount(false);
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const whatsappHref = buildWhatsAppOrderUrl({
    itemName: product.name,
    size,
    priceNaira: product.priceNaira,
    customerName,
    deliveryAddress,
  });

  const messagePreview = [
    'I want to order from WainSzn:',
    `Item: ${product.name}`,
    `Size: ${size}`,
    `Price: ${formatNaira(product.priceNaira)}`,
    `Name: ${customerName.trim() || '[Your Name]'}`,
    `Delivery Address: ${deliveryAddress.trim() || '[Your Delivery Address]'}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(PAYCOM_ACCOUNT.accountNumber);
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      setCopiedAccount(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-sheet-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full sm:max-w-lg bg-[#121215] border border-zinc-800 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Mobile grab handle */}
        <div className="sm:hidden flex justify-center pt-3">
          <div className="w-10 h-1 bg-zinc-700 rounded-full" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-zinc-400">Quick Order · Nigeria-Wide</p>
            <h3
              id="order-sheet-title"
              className="font-display text-2xl font-bold text-white truncate"
            >
              {product.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Item summary row */}
          <div className="flex items-center gap-4 pb-4 border-b border-zinc-800/80">
            <img
              src={product.image}
              alt={product.alt}
              referrerPolicy="no-referrer"
              className="w-20 h-16 object-cover rounded-xl bg-zinc-900 border border-zinc-800 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-300 truncate">
                {product.fabricNote}
              </p>
              <p className="font-mono text-lg font-bold text-[#A3FF12] tabular-nums mt-0.5">
                {formatNaira(product.priceNaira)}
              </p>
            </div>
          </div>

          {/* Size selector */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-zinc-300">
              Select Size
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => {
                const active = size === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    aria-pressed={active}
                    className={`min-h-[44px] min-w-[52px] px-4 text-xs font-mono font-bold rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
                      active
                        ? 'bg-[#A3FF12] text-[#09090B] border-[#A3FF12]'
                        : 'bg-zinc-900 text-zinc-200 border-zinc-700 hover:border-zinc-500'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Customer Name & Delivery Address */}
          <div className="space-y-3.5">
            <label className="block space-y-1.5">
              <span className="block text-xs font-semibold text-zinc-300">
                Your Name
              </span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Tunde Adeyemi"
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#A3FF12]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="block text-xs font-semibold text-zinc-300">
                Delivery Address (Street, City, State)
              </span>
              <textarea
                rows={2}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="e.g. 14 Admiralty Way, Lekki Phase 1, Lagos"
                className="w-full px-3.5 py-2.5 bg-[#09090B] border border-zinc-700 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#A3FF12] resize-none"
              />
            </label>
          </div>

          {/* Live Pre-Filled WhatsApp Message Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-400">
                Pre-filled WhatsApp Message
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-[#A3FF12] transition-colors py-1 px-2 rounded-md"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#A3FF12]" aria-hidden="true" />
                    <span className="text-[#A3FF12]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy text</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-3.5 bg-[#09090B] border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed">
              {messagePreview}
            </pre>
          </div>

          {/* Direct Bank Transfer (Paycom / OPay) */}
          <div className="p-3.5 bg-[#09090B] border border-zinc-800 rounded-xl flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <p className="text-xs font-medium text-zinc-400">
                Bank Transfer · {PAYCOM_ACCOUNT.bankName}
              </p>
              <p className="font-mono text-sm font-bold text-white tabular-nums">
                {PAYCOM_ACCOUNT.accountNumber} · {PAYCOM_ACCOUNT.accountName}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyAccount}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-xs font-semibold text-zinc-200 rounded-lg transition-colors shrink-0"
            >
              {copiedAccount ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#A3FF12]" aria-hidden="true" />
                  <span className="text-[#A3FF12]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Acct</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Sticky Footer CTAs */}
        <div className="p-5 sm:p-6 pt-4 border-t border-zinc-800 bg-[#121215] flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 bg-[#A3FF12] text-[#09090B] font-bold text-sm rounded-xl hover:bg-[#b5ff3b] active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>

          <a
            href={product.paystackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 bg-zinc-900 border border-zinc-700 text-white font-semibold text-sm rounded-xl hover:border-zinc-500 hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12]"
          >
            <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pay Card (Paystack)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
