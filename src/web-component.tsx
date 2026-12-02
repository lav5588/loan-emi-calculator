import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { LoanEmiCalculator, type LoanEmiCalculatorProps } from './components';
import type { TenureUnit } from './emi';
import tailwindStyles from './index.css?inline';

const OBSERVED_ATTRIBUTES = [
  'default-amount',
  'default-rate',
  'default-tenure',
  'default-tenure-unit',
  'currency',
  'locale',
] as const;

class LoanEmiCalculatorElement extends HTMLElement {
  private root: Root | null = null;
  private mountPoint: HTMLDivElement | null = null;

  static get observedAttributes() {
    return [...OBSERVED_ATTRIBUTES];
  }

  connectedCallback() {
    if (!this.shadowRoot) {
      const shadow = this.attachShadow({ mode: 'open' });
      const style = document.createElement('style');
      style.textContent = tailwindStyles;
      this.mountPoint = document.createElement('div');
      shadow.append(style, this.mountPoint);
    }

    if (!this.root && this.mountPoint) {
      this.root = createRoot(this.mountPoint);
    }
    this.renderComponent();
  }

  attributeChangedCallback() {
    this.renderComponent();
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = null;
  }

  private parseNumberAttr(name: string): number | undefined {
    const raw = this.getAttribute(name);
    if (raw === null || raw.trim() === '') return undefined;
    const value = Number(raw);
    return Number.isFinite(value) ? value : undefined;
  }

  private getProps(): LoanEmiCalculatorProps {
    const unitAttr = this.getAttribute('default-tenure-unit');
    const defaultTenureUnit: TenureUnit | undefined =
      unitAttr === 'years' || unitAttr === 'months' ? unitAttr : undefined;

    return {
      defaultAmount: this.parseNumberAttr('default-amount'),
      defaultRate: this.parseNumberAttr('default-rate'),
      defaultTenure: this.parseNumberAttr('default-tenure'),
      defaultTenureUnit,
      currency: this.getAttribute('currency') ?? undefined,
      locale: this.getAttribute('locale') ?? undefined,
    };
  }

  private renderComponent() {
    if (!this.root) return;
    this.root.render(
      <StrictMode>
        <LoanEmiCalculator {...this.getProps()} />
      </StrictMode>
    );
  }
}

export function registerLoanEmiCalculator(tagName = 'loan-emi-calculator') {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, LoanEmiCalculatorElement);
  }
}

export { LoanEmiCalculatorElement };
