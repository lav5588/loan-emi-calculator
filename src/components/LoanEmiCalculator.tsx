import { useMemo, useState } from 'react';
import {
  calculateEmi,
  LIMITS,
  type TenureUnit,
  validateEmiInputs,
} from '../emi';
import { EmiSummary } from './EmiSummary';
import { NumberField } from './NumberField';
import { SegmentedToggle } from './SegmentedToggle';

export interface LoanEmiCalculatorProps {
  defaultAmount?: number;
  defaultRate?: number;
  defaultTenure?: number;
  defaultTenureUnit?: TenureUnit;
  currency?: string;
  locale?: string;
}

const TENURE_OPTIONS = [
  { value: 'years', label: 'Years' },
  { value: 'months', label: 'Months' },
] as const;

export function LoanEmiCalculator({
  defaultAmount = 250000,
  defaultRate = 7.5,
  defaultTenure = 5,
  defaultTenureUnit = 'years',
  currency = 'USD',
  locale = 'en-US',
}: LoanEmiCalculatorProps) {
  const [amount, setAmount] = useState(String(defaultAmount));
  const [rate, setRate] = useState(String(defaultRate));
  const [tenure, setTenure] = useState(String(defaultTenure));
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>(defaultTenureUnit);

  const { errors, parsed } = useMemo(
    () => validateEmiInputs({ amount, rate, tenure, tenureUnit }),
    [amount, rate, tenure, tenureUnit]
  );

  const result = useMemo(
    () => (parsed ? calculateEmi(parsed.principal, parsed.annualRate, parsed.months) : null),
    [parsed]
  );

  const currencySymbol = useMemo(() => {
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).formatToParts(0);
    return parts.find((part) => part.type === 'currency')?.value ?? currency;
  }, [currency, locale]);

  const handleUnitChange = (nextUnit: TenureUnit) => {
    if (nextUnit === tenureUnit) return;
    const numericTenure = Number(tenure);
    if (tenure.trim() !== '' && Number.isFinite(numericTenure) && numericTenure > 0) {
      if (nextUnit === 'months') {
        setTenure(String(Math.round(numericTenure * 12)));
      } else {
        const years = numericTenure / 12;
        setTenure(Number.isInteger(years) ? String(years) : String(Number(years.toFixed(2))));
      }
    }
    setTenureUnit(nextUnit);
  };

  const handleReset = () => {
    setAmount(String(defaultAmount));
    setRate(String(defaultRate));
    setTenure(String(defaultTenure));
    setTenureUnit(defaultTenureUnit);
  };

  return (
    <section
      aria-label="Loan EMI Calculator"
      className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5"
    >
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Loan EMI Calculator
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Estimate your monthly payment and total interest
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset calculator inputs"
          className="cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
        >
          Reset
        </button>
      </header>

      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} noValidate>
        <NumberField
          label="Loan Amount"
          value={amount}
          onChange={setAmount}
          error={errors.amount}
          prefix={currencySymbol}
          min={LIMITS.minAmount}
          max={LIMITS.maxAmount}
          placeholder="e.g. 250000"
        />

        <NumberField
          label="Interest Rate (p.a.)"
          value={rate}
          onChange={setRate}
          error={errors.rate}
          suffix="%"
          min={LIMITS.minRate}
          max={LIMITS.maxRate}
          step={0.1}
          placeholder="e.g. 7.5"
        />

        <NumberField
          label="Loan Tenure"
          value={tenure}
          onChange={setTenure}
          error={errors.tenure}
          suffix={tenureUnit}
          min={1}
          step={tenureUnit === 'months' ? 1 : 'any'}
          placeholder={tenureUnit === 'years' ? 'e.g. 5' : 'e.g. 60'}
          headerAction={
            <SegmentedToggle
              options={TENURE_OPTIONS}
              value={tenureUnit}
              onChange={handleUnitChange}
              ariaLabel="Tenure unit"
            />
          }
        />
      </form>

      <EmiSummary result={result} currency={currency} locale={locale} />
    </section>
  );
}
