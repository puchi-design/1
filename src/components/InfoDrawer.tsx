import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CopyDictionary, DrawerSection } from '../data/i18n';
import { calculateMorPayout } from '../utils/onboarding';

interface InfoDrawerProps {
  section: DrawerSection | null;
  copy: CopyDictionary['drawer'];
  onClose: () => void;
  onStartOnboarding: () => void;
}

const DOCS_SNIPPET = `import { Meridian } from '@meridian/sdk';

const meridian = new Meridian({
  apiKey: process.env.MERIDIAN_SECRET_KEY!,
});

const session = await meridian.checkout.sessions.create({
  priceId: 'pri_01JMERIDIANPRO',
  customerEmail: 'buyer@studio.com',
  successUrl: 'https://yourstore.com/welcome',
});`;

function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function InfoDrawer({ section, copy, onClose, onStartOnboarding }: InfoDrawerProps) {
  const [amountInput, setAmountInput] = useState('100');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!section) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [section, onClose]);

  if (!section) return null;

  const data = copy.sections[section];
  const parsedAmount = Number.parseFloat(amountInput);
  const payout = calculateMorPayout(Number.isNaN(parsedAmount) ? 0 : parsedAmount);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DOCS_SNIPPET);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <button
        type="button"
        aria-label={copy.close}
        onClick={onClose}
        className="fixed inset-0 bg-[#0B162C]/32 cursor-pointer"
      />

      <aside className="animate-drawer-enter relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[#C4A265]/40 bg-[#FAF7F1] shadow-[-24px_0_60px_-20px_rgba(11,22,44,0.22)]">
        <div className="flex items-center justify-between border-b border-[#0B162C]/[0.08] px-6 py-5">
          <h2 id="drawer-title" className="font-display text-lg font-bold tracking-tight text-[#0B162C]">
            {data.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#4A5568] transition-colors hover:bg-[#0B162C]/[0.06] hover:text-[#0B162C] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="text-sm leading-relaxed text-[#4A5568]">{data.lead}</p>

          <div className="mt-6 divide-y divide-[#0B162C]/[0.08]">
            {data.items.map((item) => (
              <div key={item.index} className="py-4 first:pt-0">
                <h3 className="font-display text-[15px] font-semibold text-[#0B162C]">
                  <span className="mr-2 font-mono-tabular text-xs font-semibold text-[#9C7A3C]">
                    {item.index}.
                  </span>
                  {item.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A6577]">{item.detail}</p>
              </div>
            ))}
          </div>

          {data.codeTitle && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-[#4A5568]">
                <span className="font-medium">{data.codeTitle}</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 font-medium text-[#0B162C] transition-colors hover:text-[#8C6A2E] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#8C6A2E]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-[#0B162C]/10 bg-[#0B162C] p-4 font-mono-tabular text-xs leading-relaxed text-[#EFE9DC]">
                <code>{DOCS_SNIPPET}</code>
              </pre>
            </div>
          )}

          {data.calculator && (
            <div className="mt-6 border-t border-[#0B162C]/[0.1] pt-6">
              <h3 className="font-display text-[15px] font-semibold text-[#0B162C]">
                {data.calculator.heading}
              </h3>
              <p className="mt-1 text-xs text-[#5A6577]">{data.calculator.rateNote}</p>

              <div className="mt-4">
                <label htmlFor="pricing-amount" className="block text-xs font-semibold text-[#18243A]">
                  {data.calculator.inputLabel}
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-tabular text-sm text-[#7A8699]">
                    $
                  </span>
                  <input
                    id="pricing-amount"
                    type="number"
                    min="0"
                    max="1000000"
                    step="1"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="h-11 w-full rounded-lg border border-[#D5DBE3] bg-[#FFFEFC] pl-8 pr-3.5 font-mono-tabular text-sm text-[#0B162C] focus:border-[#0B162C] focus:outline-none"
                  />
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[#0B162C]/[0.08] pt-4">
                <div>
                  <dt className="text-[11px] text-[#6B7688]">{data.calculator.feeLabel}</dt>
                  <dd className="mt-1 font-mono-tabular text-sm font-medium text-[#0B162C]">
                    {formatUsd(payout.fee)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#6B7688]">{data.calculator.netLabel}</dt>
                  <dd
                    data-testid="calculator-net"
                    className="mt-1 font-mono-tabular text-sm font-bold text-[#8C6A2E]"
                  >
                    {formatUsd(payout.net)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#6B7688]">{data.calculator.effectiveLabel}</dt>
                  <dd className="mt-1 font-mono-tabular text-sm font-medium text-[#0B162C]">
                    {payout.effectiveRate.toFixed(2)}%
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        <div className="border-t border-[#0B162C]/[0.08] bg-[#F5F0E6] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartOnboarding();
            }}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0B162C] px-5 text-sm font-semibold text-[#FFFEFC] transition-colors hover:bg-[#15284A] cursor-pointer"
          >
            <span>{copy.startOnboarding}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}
