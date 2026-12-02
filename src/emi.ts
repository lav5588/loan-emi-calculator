export type TenureUnit = 'years' | 'months';

export interface EmiInputs {
  amount: string;
  rate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}

export interface ValidationErrors {
  amount?: string;
  rate?: string;
  tenure?: string;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
  months: number;
}

export const LIMITS = {
  minAmount: 1,
  maxAmount: 1_000_000_000,
  minRate: 0,
  maxRate: 100,
  minMonths: 1,
  maxMonths: 600,
} as const;

function parseFiniteNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function validateEmiInputs(inputs: EmiInputs): {
  errors: ValidationErrors;
  parsed: { principal: number; annualRate: number; months: number } | null;
} {
  const errors: ValidationErrors = {};

  const amount = parseFiniteNumber(inputs.amount);
  if (amount === null) {
    errors.amount = 'Enter a valid loan amount.';
  } else if (amount < LIMITS.minAmount) {
    errors.amount = 'Loan amount must be greater than 0.';
  } else if (amount > LIMITS.maxAmount) {
    errors.amount = `Loan amount cannot exceed ${LIMITS.maxAmount.toLocaleString('en-US')}.`;
  }

  const rate = parseFiniteNumber(inputs.rate);
  if (rate === null) {
    errors.rate = 'Enter a valid interest rate.';
  } else if (rate < LIMITS.minRate) {
    errors.rate = 'Interest rate cannot be negative.';
  } else if (rate > LIMITS.maxRate) {
    errors.rate = `Interest rate cannot exceed ${LIMITS.maxRate}%.`;
  }

  const tenureValue = parseFiniteNumber(inputs.tenure);
  let months: number | null = null;

  if (tenureValue === null) {
    errors.tenure = 'Enter a valid loan tenure.';
  } else if (tenureValue <= 0) {
    errors.tenure = 'Tenure must be greater than 0.';
  } else if (inputs.tenureUnit === 'months') {
    if (!Number.isInteger(tenureValue)) {
      errors.tenure = 'Tenure in months must be a whole number.';
    } else if (tenureValue < LIMITS.minMonths || tenureValue > LIMITS.maxMonths) {
      errors.tenure = `Tenure must be between ${LIMITS.minMonths} and ${LIMITS.maxMonths} months.`;
    } else {
      months = tenureValue;
    }
  } else {
    const computedMonths = tenureValue * 12;
    const roundedMonths = Math.round(computedMonths);
    if (Math.abs(computedMonths - roundedMonths) > 1e-9) {
      errors.tenure = 'Tenure in years must equal a whole number of months.';
    } else if (roundedMonths < LIMITS.minMonths || roundedMonths > LIMITS.maxMonths) {
      errors.tenure = `Tenure must be between 1 month and ${LIMITS.maxMonths / 12} years.`;
    } else {
      months = roundedMonths;
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    amount === null ||
    rate === null ||
    months === null
  ) {
    return { errors, parsed: null };
  }

  return {
    errors,
    parsed: {
      principal: amount,
      annualRate: rate,
      months,
    },
  };
}

export function calculateEmi(
  principal: number,
  annualRate: number,
  months: number
): EmiResult {
  if (annualRate === 0) {
    const monthlyEmi = principal / months;
    return {
      monthlyEmi,
      totalInterest: 0,
      totalPayment: principal,
      principal,
      months,
    };
  }

  const monthlyRate = annualRate / (12 * 100);
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = monthlyEmi * months;
  const totalInterest = Math.max(0, totalPayment - principal);

  return {
    monthlyEmi,
    totalInterest,
    totalPayment,
    principal,
    months,
  };
}

export function formatCurrency(
  value: number,
  currency = 'USD',
  locale = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
