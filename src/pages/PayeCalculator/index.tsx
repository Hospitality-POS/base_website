import { Link } from '@umijs/max';
import React, { useMemo, useState } from 'react';

import SEO from '@/components/SEO';
import { fmt } from '@/constants/site';
import { BANDS, calculate, grossForNet, NssfMode, RATES } from '@/utils/paye';

const money = (n: number) =>
  n.toLocaleString('en-KE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const num = (v: string) => Math.max(0, parseFloat(v.replace(/,/g, '')) || 0);

const Seg: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}> = ({ label, value, onChange, options }) => (
  <div className="seg" role="group" aria-label={label}>
    {options.map(([v, l]) => (
      <button
        key={v}
        type="button"
        aria-pressed={value === v}
        onClick={() => onChange(v)}
      >
        {l}
      </button>
    ))}
  </div>
);

const PayeCalculator: React.FC = () => {
  const [mode, setMode] = useState<'gross' | 'net'>('gross');
  const [amount, setAmount] = useState('65000');
  const [allowances, setAllowances] = useState('0');
  const [nssf, setNssf] = useState<NssfMode>('tier12');
  const [shif, setShif] = useState(true);
  const [housingLevy, setHousingLevy] = useState(true);
  const [pension, setPension] = useState('0');
  const [insurance, setInsurance] = useState('0');
  const [secondary, setSecondary] = useState(false);
  const [period, setPeriod] = useState<'month' | 'year'>('month');

  const r = useMemo(() => {
    const base = {
      allowances: num(allowances),
      nssf,
      shif,
      housingLevy,
      pension: num(pension),
      insurancePremium: num(insurance),
      secondary,
    };
    const basic = mode === 'net' ? grossForNet(num(amount), base) : num(amount);
    return { basic, ...calculate({ ...base, basic }) };
  }, [
    mode,
    amount,
    allowances,
    nssf,
    shif,
    housingLevy,
    pension,
    insurance,
    secondary,
  ]);

  const k = period === 'year' ? 12 : 1;
  const v = (n: number) => money(n * k);
  const per = period === 'year' ? 'a year' : 'a month';

  return (
    <>
      <SEO
        title="PAYE Calculator Kenya 2026 | Net Pay, NSSF, SHIF and Housing Levy"
        description="Free Kenya PAYE calculator for 2026. Work out net pay or gross pay with current KRA tax bands, NSSF 4th schedule, SHIF 2.75% and the 1.5% Housing Levy."
        keywords="PAYE calculator Kenya, net pay calculator Kenya, KRA PAYE 2026, NSSF calculator, SHIF calculator, housing levy calculator, salary calculator Kenya"
        canonical="/paye-calculator"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Base PAYE Calculator',
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'KES' },
        }}
      />
      <div className="wrap">
        <div className="page-head">
          <span className="eyebrow">Free tool · Kenya 2026 rates</span>
          <h1>PAYE calculator.</h1>
          <p className="lede">
            Work out take-home pay, or the gross pay needed for a net figure.
            Same rules Base Bandu uses to run payroll.
          </p>
        </div>

        <div className="calc paye">
          <form className="calc-in" onSubmit={(e) => e.preventDefault()}>
            <div className="crow">
              <span className="lbl">Start from</span>
              <div className="opts">
                <Seg
                  label="Salary type"
                  value={mode}
                  onChange={(x) => setMode(x as 'gross' | 'net')}
                  options={[
                    ['gross', 'Gross pay'],
                    ['net', 'Net pay'],
                  ]}
                />
              </div>
            </div>
            <div className="crow">
              <label htmlFor="pc-amount">
                {mode === 'net' ? 'Net pay' : 'Basic pay'}
              </label>
              <div className="opts">
                <input
                  id="pc-amount"
                  type="text"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  style={{ width: 160 }}
                />
                <span className="mini">KES per month</span>
              </div>
            </div>
            <div className="crow">
              <label htmlFor="pc-allow">Allowances</label>
              <div className="opts">
                <input
                  id="pc-allow"
                  type="text"
                  inputMode="decimal"
                  value={allowances}
                  onChange={(e) => setAllowances(e.target.value)}
                  style={{ width: 160 }}
                />
                <span className="mini">taxable, e.g. house or transport</span>
              </div>
            </div>
            <div className="crow">
              <span className="lbl">NSSF</span>
              <div className="opts">
                <Seg
                  label="NSSF rates"
                  value={nssf}
                  onChange={(x) => setNssf(x as NssfMode)}
                  options={[
                    ['tier12', 'Tier I & II'],
                    ['tier1', 'Tier I only'],
                    ['old', 'Old rate'],
                    ['none', 'None'],
                  ]}
                />
              </div>
            </div>
            <div className="crow">
              <span className="lbl">Deduct</span>
              <div className="opts">
                <span className="toggle">
                  <input
                    id="pc-shif"
                    type="checkbox"
                    checked={shif}
                    onChange={(e) => setShif(e.target.checked)}
                  />
                  <label htmlFor="pc-shif">SHIF 2.75%</label>
                </span>
                <span className="toggle">
                  <input
                    id="pc-ahl"
                    type="checkbox"
                    checked={housingLevy}
                    onChange={(e) => setHousingLevy(e.target.checked)}
                  />
                  <label htmlFor="pc-ahl">Housing Levy 1.5%</label>
                </span>
              </div>
            </div>
            <div className="crow">
              <label htmlFor="pc-pension">Pension</label>
              <div className="opts">
                <input
                  id="pc-pension"
                  type="text"
                  inputMode="decimal"
                  value={pension}
                  onChange={(e) => setPension(e.target.value)}
                  style={{ width: 120 }}
                />
                <span className="mini">
                  your contribution, tax-free up to 20,000
                </span>
              </div>
            </div>
            <div className="crow">
              <label htmlFor="pc-ins">Insurance</label>
              <div className="opts">
                <input
                  id="pc-ins"
                  type="text"
                  inputMode="decimal"
                  value={insurance}
                  onChange={(e) => setInsurance(e.target.value)}
                  style={{ width: 120 }}
                />
                <span className="mini">
                  monthly premium, 15% relief up to 5,000
                </span>
              </div>
            </div>
            <div className="crow">
              <span className="lbl">Job</span>
              <div className="opts">
                <span className="toggle">
                  <input
                    id="pc-sec"
                    type="checkbox"
                    checked={secondary}
                    onChange={(e) => setSecondary(e.target.checked)}
                  />
                  <label htmlFor="pc-sec">
                    Secondary employment (flat 35%, no relief)
                  </label>
                </span>
              </div>
            </div>
          </form>

          <div className="calc-out" aria-live="polite">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span className="eyebrow">Take-home pay</span>
              <Seg
                label="Show per"
                value={period}
                onChange={(x) => setPeriod(x as 'month' | 'year')}
                options={[
                  ['month', 'Month'],
                  ['year', 'Year'],
                ]}
              />
            </div>
            <div>
              <div className="big">KES {v(r.net)}</div>
              <div className="sub">
                net pay {per} · PAYE is {(r.effectiveRate * 100).toFixed(1)}% of
                gross
              </div>
            </div>
            {mode === 'net' && (
              <div className="line">
                <span>Basic pay needed</span>
                <span>{v(r.basic)}</span>
              </div>
            )}
            <div className="line">
              <span>Gross pay</span>
              <span>{v(r.gross)}</span>
            </div>
            <div className="line">
              <span>
                NSSF
                {nssf === 'tier12'
                  ? ` (I ${money(r.nssf.tier1)} · II ${money(r.nssf.tier2)})`
                  : ''}
              </span>
              <span>−{v(r.nssf.total)}</span>
            </div>
            <div className="line">
              <span>SHIF</span>
              <span>−{v(r.shif)}</span>
            </div>
            <div className="line">
              <span>Housing Levy</span>
              <span>−{v(r.housingLevy)}</span>
            </div>
            {r.pension > 0 && (
              <div className="line">
                <span>Pension</span>
                <span>−{v(r.pension)}</span>
              </div>
            )}
            <div className="line">
              <span>Taxable pay</span>
              <span>{v(r.taxable)}</span>
            </div>
            <div className="line">
              <span>Income tax</span>
              <span>{v(r.incomeTax)}</span>
            </div>
            <div className="line">
              <span>Personal relief</span>
              <span>−{v(r.personalRelief)}</span>
            </div>
            {r.insuranceRelief > 0 && (
              <div className="line">
                <span>Insurance relief</span>
                <span>−{v(r.insuranceRelief)}</span>
              </div>
            )}
            <div className="line">
              <span>
                <b>PAYE</b>
              </span>
              <span>
                <b>−{v(r.paye)}</b>
              </span>
            </div>
            <div className="line" style={{ border: 0 }}>
              <span>Total deductions</span>
              <span>{v(r.deductions)}</span>
            </div>
            <p className="sub">
              Employer also pays NSSF {money(r.employer.nssf * k)}, Housing Levy{' '}
              {money(r.employer.housingLevy * k)} and NITA{' '}
              {money(r.employer.nita * k)}. Total cost to employer KES{' '}
              {v(r.employerCost)} {per}.
            </p>
            <Link className="btn btn-go" to="/get-started?product=bandu">
              Run payroll on Base Bandu
            </Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">How PAYE is worked out</span>
            <h2 style={{ marginTop: 12 }}>Your tax, band by band.</h2>
            <p className="lede" style={{ marginTop: 14 }}>
              PAYE is charged on taxable pay: gross pay less NSSF, SHIF, Housing
              Levy and pension. Each band is taxed at its own rate, then
              personal relief of KES {fmt(RATES.personalRelief)} comes off.
              There is no PAYE when taxable pay is below KES{' '}
              {fmt(RATES.minTaxable)}.
            </p>
          </div>
          <div className="tbl-wrap">
            <table className="matrix" style={{ minWidth: 0 }}>
              <thead>
                <tr>
                  <th scope="col">Monthly band (KES)</th>
                  <th scope="col">Rate</th>
                  <th scope="col">Your pay in band</th>
                  <th scope="col">Tax</th>
                </tr>
              </thead>
              <tbody>
                {r.bands.map((b, i) => (
                  <tr key={b.label}>
                    <td>{BANDS[i].label}</td>
                    <td className="a">{(b.rate * 100).toString()}%</td>
                    <td className="a">{money(b.amount * k)}</td>
                    <td className="a">{money(b.tax * k)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Rates used</span>
            <h2>Current statutory rates.</h2>
          </div>
          <div className="three">
            <div className="card">
              <span className="eyebrow">NSSF · 4th schedule</span>
              <p>
                6% of pay up to KES 108,000. Tier I is the first KES 9,000 (max
                540); Tier II the rest (max 5,940). Employer matches.
              </p>
            </div>
            <div className="card">
              <span className="eyebrow">SHIF and Housing Levy</span>
              <p>
                SHIF is 2.75% of gross, at least KES 300. Housing Levy is 1.5%,
                matched by the employer. Both are deducted before tax.
              </p>
            </div>
            <div className="card">
              <span className="eyebrow">Reliefs</span>
              <p>
                Personal relief KES 2,400 a month. Insurance relief 15% of
                premiums, up to KES 5,000. Pension is tax-free up to KES 20,000
                a month.
              </p>
            </div>
          </div>
          <p className="mini" style={{ marginTop: 14 }}>
            For guidance only. Rates follow the Finance Act 2023, the SHI Act
            and the NSSF 4th schedule (February 2026). Check your own position
            with KRA or a tax adviser.
          </p>
        </div>
      </section>
    </>
  );
};

export default PayeCalculator;
