/**
 * Kenya payroll calculator — mirrors Base Bandu's payroll engine
 * (biggie_api services/banduDeductionService.js) so the website shows the
 * same figures a Bandu payslip would.
 *
 *  - NSSF (4th schedule, Feb 2026): 6% of pensionable pay up to the
 *    KES 108,000 upper earnings limit; Tier I covers the first KES 9,000
 *  - SHIF: 2.75% of gross, minimum KES 300
 *  - Affordable Housing Levy: 1.5% of gross (employer matches)
 *  - Taxable pay = gross − NSSF − SHIF − Housing Levy − pension (≤ 20,000)
 *  - PAYE bands (Finance Act 2023), personal relief KES 2,400, no PAYE below
 *    KES 24,001 taxable pay, insurance relief 15% of premium (≤ 5,000)
 *  - Secondary employment: flat 35%, no reliefs
 *  - NITA: KES 50, employer-paid
 */

export type NssfMode = 'tier12' | 'tier1' | 'old' | 'none';

export interface PayeInput {
  basic: number;
  allowances?: number;
  nssf?: NssfMode;
  shif?: boolean;
  housingLevy?: boolean;
  pension?: number;
  insurancePremium?: number;
  secondary?: boolean;
}

export const BANDS = [
  { from: 0, to: 24000, rate: 0.1, label: 'First 24,000' },
  { from: 24001, to: 32333, rate: 0.25, label: 'Next 8,333' },
  { from: 32334, to: 500000, rate: 0.3, label: 'Next 467,667' },
  { from: 500001, to: 800000, rate: 0.325, label: 'Next 300,000' },
  { from: 800001, to: Infinity, rate: 0.35, label: 'Above 800,000' },
];

export const RATES = {
  nssfRate: 0.06,
  nssfLowerLimit: 9000,
  nssfUpperLimit: 108000,
  shifRate: 0.0275,
  shifMin: 300,
  housingLevyRate: 0.015,
  personalRelief: 2400,
  minTaxable: 24001,
  pensionCap: 20000,
  insuranceReliefRate: 0.15,
  insuranceReliefCap: 5000,
  secondaryRate: 0.35,
  nita: 50,
};

const cents = (n: number) => Math.round(n * 100) / 100;
const ceilCents = (n: number) => Math.ceil(n * 100) / 100;

export function nssfFor(gross: number, mode: NssfMode = 'tier12') {
  if (mode === 'none' || gross <= 0) return { tier1: 0, tier2: 0, total: 0 };
  if (mode === 'old') return { tier1: 200, tier2: 0, total: 200 };
  const { nssfRate, nssfLowerLimit, nssfUpperLimit } = RATES;
  const pensionable = Math.min(gross, nssfUpperLimit);
  const tier1 = cents(Math.min(pensionable, nssfLowerLimit) * nssfRate);
  const tier2 =
    mode === 'tier1'
      ? 0
      : cents(Math.max(0, pensionable - nssfLowerLimit) * nssfRate);
  return { tier1, tier2, total: cents(tier1 + tier2) };
}

/** Tax before reliefs, band by band. */
export function taxByBand(taxable: number) {
  let remaining = Math.max(0, taxable);
  return BANDS.map((b) => {
    const width = b.from > 0 ? b.to - b.from + 1 : b.to;
    const amount = Math.min(remaining, width);
    remaining -= amount;
    return {
      ...b,
      amount: Math.max(0, amount),
      tax: Math.max(0, amount) * b.rate,
    };
  });
}

export function calculate(input: PayeInput) {
  const allowances = Math.max(0, input.allowances || 0);
  const gross = Math.max(0, input.basic || 0) + allowances;
  const nssf = nssfFor(gross, input.nssf || 'tier12');
  const shif =
    input.shif === false || gross <= 0
      ? 0
      : cents(Math.max(gross * RATES.shifRate, RATES.shifMin));
  const housingLevy =
    input.housingLevy === false ? 0 : cents(gross * RATES.housingLevyRate);
  const pension = Math.min(Math.max(0, input.pension || 0), RATES.pensionCap);

  const taxable = Math.max(
    0,
    gross - nssf.total - shif - housingLevy - pension,
  );
  const bands = taxByBand(taxable);

  let incomeTax = 0;
  let personalRelief = 0;
  let insuranceRelief = 0;
  if (input.secondary) {
    incomeTax = ceilCents(taxable * RATES.secondaryRate);
  } else {
    incomeTax =
      taxable >= RATES.minTaxable
        ? ceilCents(bands.reduce((s, b) => s + b.tax, 0))
        : 0;
    personalRelief = RATES.personalRelief;
    insuranceRelief = cents(
      Math.min(
        Math.max(0, input.insurancePremium || 0) * RATES.insuranceReliefRate,
        RATES.insuranceReliefCap,
      ),
    );
  }
  const paye = Math.max(0, cents(incomeTax - personalRelief - insuranceRelief));
  const deductions = cents(nssf.total + shif + housingLevy + pension + paye);
  const net = cents(gross - deductions);

  const employer = {
    nssf: nssf.total,
    housingLevy,
    nita: gross > 0 ? RATES.nita : 0,
  };
  const employerCost = cents(
    gross + employer.nssf + employer.housingLevy + employer.nita,
  );

  return {
    gross,
    nssf,
    shif,
    housingLevy,
    pension,
    taxable,
    bands,
    incomeTax,
    personalRelief,
    insuranceRelief,
    paye,
    deductions,
    net,
    effectiveRate: gross > 0 ? paye / gross : 0,
    employer,
    employerCost,
  };
}

/** Finds the gross basic pay that gives the requested net pay. */
export function grossForNet(
  targetNet: number,
  input: Omit<PayeInput, 'basic'>,
) {
  if (targetNet <= 0) return 0;
  let lo = 0;
  let hi = Math.max(targetNet * 3, 50000);
  while (calculate({ ...input, basic: hi }).net < targetNet) hi *= 2;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (calculate({ ...input, basic: mid }).net < targetNet) lo = mid;
    else hi = mid;
  }
  // `basic` excludes allowances, which calculate() adds back to make gross.
  return Math.ceil(hi * 100) / 100;
}
