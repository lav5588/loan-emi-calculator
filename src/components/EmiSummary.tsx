import { formatCurrency, type EmiResult } from '../emi';

export interface EmiSummaryProps {
  result: EmiResult | null;
  currency: string;
  locale: string;
}

export function EmiSummary({ result, currency, locale }: EmiSummaryProps) {
  const format = (value: number) => formatCurrency(value, currency, locale);
  const principalShare =
    result && result.totalPayment > 0
      ? Math.min(100, Math.max(0, (result.principal / result.totalPayment) * 100))
      : 100;

  return (
    <div
      aria-live="polite"
      className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4"
    >
      <div className="border-b border-slate-200 pb-3.5">
        <span className="block text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Monthly EMI
        </span>
        <strong className="mt-1 block text-3xl font-extrabold tracking-tight text-blue-600 tabular-nums">
          {result ? format(result.monthlyEmi) : '—'}
        </strong>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-3">
        <div>
          <span className="block text-xs font-medium text-slate-500">Total Interest</span>
          <strong className="mt-0.5 block text-base font-bold text-slate-900 tabular-nums">
            {result ? format(result.totalInterest) : '—'}
          </strong>
        </div>
        <div>
          <span className="block text-xs font-medium text-slate-500">Total Payment</span>
          <strong className="mt-0.5 block text-base font-bold text-slate-900 tabular-nums">
            {result ? format(result.totalPayment) : '—'}
          </strong>
        </div>
      </div>

      {result && (
        <>
          <div
            aria-hidden="true"
            className="mt-3.5 h-2 overflow-hidden rounded-full bg-amber-400"
          >
            <div
              className="h-full bg-blue-600 transition-[width] duration-200"
              style={{ width: `${principalShare}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-blue-600" aria-hidden="true" />
              Principal ({principalShare.toFixed(1)}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-amber-400" aria-hidden="true" />
              Interest ({(100 - principalShare).toFixed(1)}%)
            </span>
          </div>
        </>
      )}
    </div>
  );
}
