# Loan EMI Calculator

A minimal, reusable Loan EMI Calculator built with React, TypeScript, and Tailwind CSS, also exposed as a Shadow DOM Web Component (`<loan-emi-calculator>`).

## Features

- Inputs for **Loan Amount**, **Interest Rate (p.a.)**, and **Loan Tenure** (`Years` / `Months` toggle)
- Live validation with inline error states and a **Reset** button
- Outputs **Monthly EMI**, **Total Interest**, **Total Payment**, and a principal-vs-interest breakdown bar
- Handles `0%` interest loans and fractional years that map to whole months

## Project Structure

- `src/components/` — Reusable UI components (`LoanEmiCalculator`, `NumberField`, `SegmentedToggle`, `EmiSummary`)
- `src/emi.ts` — EMI calculation, input validation, and currency formatting
- `src/web-component.tsx` — `<loan-emi-calculator>` Custom Element registration

## Usage

### React

```tsx
import { LoanEmiCalculator } from './components';

<LoanEmiCalculator
  defaultAmount={250000}
  defaultRate={7.5}
  defaultTenure={5}
  defaultTenureUnit="years"
  currency="USD"
  locale="en-US"
/>
```

### Web Component

```html
<loan-emi-calculator
  default-amount="250000"
  default-rate="7.5"
  default-tenure="5"
  default-tenure-unit="years"
  currency="USD"
  locale="en-US"
></loan-emi-calculator>
```

## Scripts

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Typecheck and build for production
npm run preview  # Preview production build
```
