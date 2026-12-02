import { useId, type ReactNode } from 'react';

export interface NumberFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  prefix?: string;
  suffix?: string;
  headerAction?: ReactNode;
  min?: number;
  max?: number;
  step?: number | 'any';
  placeholder?: string;
}

export function NumberField({
  label,
  value,
  onChange,
  error,
  prefix,
  suffix,
  headerAction,
  min,
  max,
  step = 'any',
  placeholder,
}: NumberFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-slate-800">
          {label}
        </label>
        {headerAction}
      </div>

      <div
        className={`flex items-center overflow-hidden rounded-xl border transition focus-within:ring-2 ${
          error
            ? 'border-red-500 bg-red-50/70 focus-within:border-red-600 focus-within:ring-red-500/20'
            : 'border-slate-200 bg-white focus-within:border-blue-600 focus-within:ring-blue-600/15'
        }`}
      >
        {prefix && (
          <span className="select-none pl-3 pr-2 text-sm font-semibold text-slate-500" aria-hidden="true">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`w-full bg-transparent py-2.5 text-base font-medium text-slate-900 tabular-nums outline-none placeholder:text-slate-400 ${
            prefix ? 'pr-3' : 'px-3'
          } ${suffix ? 'pr-2' : ''}`}
        />
        {suffix && (
          <span className="select-none pr-3 text-sm font-semibold text-slate-500" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
