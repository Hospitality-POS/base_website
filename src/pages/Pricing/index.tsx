import { Link, useSearchParams } from '@umijs/max';
import React, { useMemo, useState } from 'react';

import SEO from '@/components/SEO';
import { useLivePlans } from '@/constants/livePlans';
import {
  BANDU,
  CardPlan,
  CARDS,
  DALA,
  DALA_OFFPLAN,
  DUKA,
  DukaKey,
  estimate,
  fmt,
  Host,
} from '@/constants/site';

const Seg: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, React.ReactNode][];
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

const YEARLY: [string, React.ReactNode][] = [
  ['m', 'Monthly'],
  [
    'y',
    <>
      Yearly <span className="save">−10%</span>
    </>,
  ],
];

const PricingPage: React.FC = () => {
  const [params] = useSearchParams();
  const live = useLivePlans();
  const initial = params.get('product');
  const [prod, setProd] = useState(
    initial && CARDS[initial] ? initial : 'duka',
  );
  const [bill, setBill] = useState('m');
  const [host, setHost] = useState<Host>('cl');
  const [staffN, setStaffN] = useState(40);

  // calculator
  const [c, setC] = useState({
    duka: 'business',
    host: 'cl' as Host,
    br: 2,
    till: 0,
    pesa: 'starter',
    mteja: '',
    ag: 0,
    bandu: 'free',
    dala: '',
    offplan: false,
    setup: 15000,
    y: true,
  });
  const set = (k: keyof typeof c, v: any) => setC({ ...c, [k]: v });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const e = useMemo(() => estimate(c), [c, live]);

  const plans: CardPlan[] =
    prod === 'duka'
      ? [
          ...(Object.keys(DUKA) as DukaKey[]).map((k) => ({
            k,
            n: DUKA[k].n,
            p: DUKA[k][host],
            pop: DUKA[k].pop,
            for: DUKA[k].for,
            inc: DUKA[k].inc,
          })),
          {
            k: 'enterprise',
            n: 'Enterprise',
            q: true,
            for: 'Large chains',
            inc: [
              'Custom tills & users',
              'Account manager & SLA',
              'On-site support',
            ],
          },
        ]
      : CARDS[prod].plans!;

  const priceBlock = (pl: CardPlan) => {
    if (pl.q)
      return (
        <div className="price">
          <b>Let&apos;s talk</b>
          <span>Custom quote</span>
        </div>
      );
    const base = pl.p!;
    if (base === 0)
      return (
        <div className="price">
          <b>Free</b>
          <span>No time limit</span>
        </div>
      );
    const m = bill === 'y' ? base * 0.9 : base;
    const sub =
      bill === 'y'
        ? `KES ${fmt(base * 12 * 0.9)} a year`
        : `KES ${fmt(base * 1.16)} incl. VAT`;
    const eg =
      prod === 'duka' && pl.k !== 'starter'
        ? `e.g. ${pl.k === 'business' ? 3 : 8} branches = KES ${fmt(
            m * (pl.k === 'business' ? 3 : 8),
          )} / month`
        : '';
    return (
      <div className="price">
        <b>
          <small>KES</small>
          {fmt(m)}
        </b>
        <span>
          {CARDS[prod].per} · {sub}
        </span>
        {eg && <span>{eg}</span>}
      </div>
    );
  };

  const band = BANDU.find((b) => staffN >= b.min && staffN <= b.max);
  const cycle = bill === 'y' ? 'Yearly' : 'Monthly';

  const calcLink = () => {
    const q = new URLSearchParams();
    if (c.duka) q.set('duka', c.duka);
    if (c.pesa) q.set('pesa', c.pesa);
    if (c.mteja) q.set('mteja', c.mteja);
    if (c.bandu) q.set('bandu', c.bandu);
    if (c.dala) q.set('dala', c.dala);
    q.set('host', c.host);
    q.set('br', String(c.br));
    q.set('cycle', c.y ? 'Yearly' : 'Monthly');
    q.set(
      'setup',
      { 0: 'none', 5000: 'starter', 15000: 'business', 35000: 'pro' }[
        c.setup
      ] || 'none',
    );
    return `/get-started?${q.toString()}`;
  };

  return (
    <>
      <SEO
        title="Pricing | Base Duka, Pesa, Bandu, Mteja and Dala in KES"
        description="Simple prices in Kenya shillings. Duka from KES 2,000 per branch, free plans for Pesa and Bandu, Dala priced by units,10% off yearly and the first month free."
        canonical="/pricing"
      />
      <div className="wrap">
        <div className="page-head">
          <span className="eyebrow">Pricing · KES · excl. 16% VAT</span>
          <h1>Simple prices. First month free.</h1>
          <div className="facts">
            <span className="fact">1 month free on everything</span>
            <span className="fact">10% off yearly</span>
            <span className="fact">Free plans for Pesa &amp; Bandu</span>
            <span className="fact">Invoiced through eTIMS</span>
          </div>
        </div>
        <div className="controls">
          <div className="tabs" role="tablist" aria-label="Products">
            {Object.keys(CARDS).map((k) => (
              <button
                key={k}
                type="button"
                className="tab"
                role="tab"
                aria-selected={k === prod}
                onClick={() => setProd(k)}
              >
                {CARDS[k].t}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Seg
              label="Billing period"
              value={bill}
              onChange={setBill}
              options={YEARLY}
            />
            {prod === 'duka' && (
              <Seg
                label="Duka hosting"
                value={host}
                onChange={(v) => setHost(v as Host)}
                options={[
                  ['cl', 'Cloud'],
                  ['op', 'On-premise'],
                ]}
              />
            )}
          </div>
        </div>

        <div className={`plans${plans.length === 5 ? ' five' : ''}`}>
          {plans.map((pl) => (
            <div key={pl.k} className={`plan${pl.pop ? ' pop' : ''}`}>
              {pl.pop && <span className="badge">Most popular</span>}
              <h3>{pl.n}</h3>
              {priceBlock(pl)}
              <p className="for">{pl.for}</p>
              <ul className="checks">
                {pl.inc.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              {pl.q ? (
                <Link className="btn btn-ghost" to="/contact">
                  Talk to sales
                </Link>
              ) : (
                <Link
                  className={`btn ${pl.pop ? 'btn-go' : 'btn-ghost'}`}
                  to={`/get-started?product=${prod}&plan=${pl.k}&host=${host}&cycle=${cycle}`}
                >
                  {pl.p === 0 ? 'Start free' : 'Try free for 30 days'}
                </Link>
              )}
            </div>
          ))}
        </div>

        {prod === 'duka' && (
          <div className="under">
            <span className="addon">
              Extra till<b>750–1,000</b>
            </span>
            <span className="addon">
              Multi-branch<b>+2,000</b>
            </span>
            <span className="addon">
              Biashara AI<b>+1,500</b>
            </span>
            <span className="addon">
              E-Signature<b>+1,000</b>
            </span>
          </div>
        )}
        {prod === 'mteja' && (
          <div className="under">
            <span className="addon">
              Extra agent<b>+500</b>
            </span>
            <span className="addon">
              WhatsApp &amp; SMS<b>at cost</b>
            </span>
          </div>
        )}
        {prod === 'pesa' && (
          <div className="under">Free plans combine with any paid plan.</div>
        )}
        {prod === 'dala' && (
          <>
            <div className="under">
              <span className="addon">
                Off-plan sales on Business
                <b>+{fmt(DALA_OFFPLAN)}</b>
              </span>
              <span className="addon">
                Commission on rent<b>None</b>
              </span>
            </div>
            <p className="mini" style={{ marginTop: 10 }}>
              Priced by units across all your properties: houses, flats, shops,
              offices or plots. A unit counts once it is added, whether it is
              let, vacant or for sale. Bands:{' '}
              {DALA.map((d) => `${d.min}–${d.max} units`).join(' · ')} · over
              500 by quote.
            </p>
          </>
        )}
        {prod === 'bandu' && (
          <div className="staff">
            <label htmlFor="staff-n">
              <b>How many staff?</b>
            </label>
            <div style={{ display: 'grid', gap: 8 }}>
              <input
                id="staff-n"
                type="range"
                min={1}
                max={320}
                value={staffN}
                onChange={(ev) => setStaffN(+ev.target.value)}
              />
              <output htmlFor="staff-n">
                {band
                  ? `${staffN} staff → Bandu ${band.n} · ${
                      band.p
                        ? `KES ${fmt(
                            bill === 'y' ? band.p * 0.9 : band.p,
                          )} / month`
                        : 'Free'
                    }`
                  : `${staffN} staff → Enterprise · custom quote`}
              </output>
            </div>
            <div className="bands">
              {BANDU.map((b) => (
                <span key={b.k} className={band?.k === b.k ? 'on' : undefined}>
                  {b.n} {b.min}–{b.max} · {b.p ? fmt(b.p) : 'Free'}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Base Duka plans compared</span>
            <h2>What&apos;s in each plan.</h2>
          </div>
          <div className="tbl-wrap">
            <table className="matrix">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Starter</th>
                  <th scope="col">Business</th>
                  <th scope="col">Pro</th>
                  <th scope="col">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['POS, receipts, end-of-day totals', 'y', 'y', 'y', 'y'],
                  ['Users', '3', '10 per branch', 'Unlimited', 'Unlimited'],
                  ['Tills included per branch', '1', '2', '3', 'Custom'],
                  ['Products, stock, basic reports', 'y', 'y', 'y', 'y'],
                  ['Receipt printing (print agent)', 'y', 'y', 'y', 'y'],
                  ['Refunds and petty cash', 'y', 'y', 'y', 'y'],
                  ['KRA eTIMS', '+500 / branch', 'y', 'y', 'y'],
                  ['Staff roles and shifts', 'Basic', 'y', 'y', 'y'],
                  ['Suppliers and purchase orders', 'n', 'y', 'y', 'y'],
                  [
                    'Full reports, exports, Document Center',
                    'n',
                    'y',
                    'y',
                    'y',
                  ],
                  ['Multi-branch console', 'n', '+2,000', 'y', 'y'],
                  ['Biashara AI and Health Score', 'n', '+1,500', 'y', 'y'],
                  ['Audit trail', 'n', 'n', 'y', 'y'],
                  ['E-Signature (50 docs)', 'n', '+1,000', '+1,000', 'y'],
                  ['API and custom integrations', 'n', 'n', 'n', 'y'],
                ].map(([f, ...cells]) => (
                  <tr key={f}>
                    <td>{f}</td>
                    {cells.map((v, i) => (
                      <td
                        key={i}
                        className={v === 'y' ? 'y' : v === 'n' ? 'n' : 'a'}
                      >
                        {v === 'y' ? '✓' : v === 'n' ? '—' : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mini" style={{ marginTop: 10 }}>
            + amount = optional add-on, KES per month.
          </p>
        </div>
      </section>

      <section className="section tight" id="calculator">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Estimate</span>
            <h2>Add up your bill.</h2>
          </div>
          <div className="calc">
            <form className="calc-in" onSubmit={(ev) => ev.preventDefault()}>
              <div className="crow">
                <label htmlFor="c-duka">Duka</label>
                <div className="opts">
                  <select
                    id="c-duka"
                    value={c.duka}
                    onChange={(ev) => set('duka', ev.target.value)}
                  >
                    <option value="">None</option>
                    <option value="starter">Starter</option>
                    <option value="business">Business</option>
                    <option value="pro">Pro</option>
                  </select>
                  <select
                    id="c-host"
                    aria-label="Duka hosting"
                    value={c.host}
                    onChange={(ev) => set('host', ev.target.value)}
                  >
                    <option value="cl">Cloud</option>
                    <option value="op">On-premise</option>
                  </select>
                  <input
                    id="c-br"
                    type="number"
                    min={1}
                    max={50}
                    value={c.br}
                    aria-label="Branches"
                    onChange={(ev) =>
                      set('br', Math.max(1, parseInt(ev.target.value, 10) || 1))
                    }
                  />
                  <span className="mini">branches</span>
                  <input
                    id="c-till"
                    type="number"
                    min={0}
                    max={20}
                    value={c.till}
                    aria-label="Extra tills per branch"
                    onChange={(ev) =>
                      set(
                        'till',
                        Math.max(0, parseInt(ev.target.value, 10) || 0),
                      )
                    }
                  />
                  <span className="mini">extra tills each</span>
                </div>
              </div>
              <div className="crow">
                <label htmlFor="c-pesa">Pesa</label>
                <div className="opts">
                  <select
                    id="c-pesa"
                    value={c.pesa}
                    onChange={(ev) => set('pesa', ev.target.value)}
                  >
                    <option value="">None</option>
                    <option value="free">Free</option>
                    <option value="starter">Starter</option>
                    <option value="business">Business</option>
                    <option value="pro">Pro</option>
                  </select>
                </div>
              </div>
              <div className="crow">
                <label htmlFor="c-mteja">Mteja</label>
                <div className="opts">
                  <select
                    id="c-mteja"
                    value={c.mteja}
                    onChange={(ev) => set('mteja', ev.target.value)}
                  >
                    <option value="">None</option>
                    <option value="starter">Starter</option>
                    <option value="business">Business</option>
                    <option value="pro">Pro</option>
                  </select>
                  <input
                    id="c-ag"
                    type="number"
                    min={0}
                    max={50}
                    value={c.ag}
                    aria-label="Extra agents"
                    onChange={(ev) =>
                      set('ag', Math.max(0, parseInt(ev.target.value, 10) || 0))
                    }
                  />
                  <span className="mini">extra agents</span>
                </div>
              </div>
              <div className="crow">
                <label htmlFor="c-bandu">Bandu</label>
                <div className="opts">
                  <select
                    id="c-bandu"
                    value={c.bandu}
                    onChange={(ev) => set('bandu', ev.target.value)}
                  >
                    <option value="">None</option>
                    {BANDU.map((b) => (
                      <option key={b.k} value={b.k}>
                        {b.n} · {b.min}–{b.max} staff
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="crow">
                <label htmlFor="c-dala">Dala</label>
                <div className="opts">
                  <select
                    id="c-dala"
                    value={c.dala}
                    onChange={(ev) => set('dala', ev.target.value)}
                  >
                    <option value="">None</option>
                    {DALA.map((d) => (
                      <option key={d.k} value={d.k}>
                        {d.n} · {d.min}–{d.max} units
                      </option>
                    ))}
                  </select>
                  {c.dala === 'business' && (
                    <label className="mini">
                      <input
                        type="checkbox"
                        checked={c.offplan}
                        onChange={(ev) => set('offplan', ev.target.checked)}
                      />{' '}
                      Off-plan sales +{fmt(DALA_OFFPLAN)}
                    </label>
                  )}
                </div>
              </div>
              <div className="crow">
                <label htmlFor="c-setup">Setup</label>
                <div className="opts">
                  <select
                    id="c-setup"
                    value={c.setup}
                    onChange={(ev) => set('setup', +ev.target.value)}
                  >
                    <option value={0}>Self-setup · free</option>
                    <option value={5000}>Starter, remote · 5,000</option>
                    <option value={15000}>Business, on-site · 15,000</option>
                    <option value={35000}>Pro project · 35,000</option>
                  </select>
                </div>
              </div>
              <div className="crow">
                <span className="lbl">Billing</span>
                <div className="opts">
                  <Seg
                    label="Calculator billing"
                    value={c.y ? 'y' : 'm'}
                    onChange={(v) => set('y', v === 'y')}
                    options={YEARLY}
                  />
                </div>
              </div>
              <p className="mini">
                Example: a café with two cloud branches, Pesa Starter and Bandu
                Free.
              </p>
            </form>
            <div className="calc-out" aria-live="polite">
              <span className="eyebrow">Your estimate</span>
              {e.lines.length ? (
                e.lines.map(([l, v]) => (
                  <div className="line" key={l}>
                    <span>{l}</span>
                    <span>{v ? fmt(v) : 'Free'}</span>
                  </div>
                ))
              ) : (
                <p className="sub">Pick at least one product.</p>
              )}
              <div style={{ paddingTop: 6 }}>
                <div className="big">KES {fmt(e.period)}</div>
                <div className="sub">
                  {c.y
                    ? `a year, after 10% off · ${fmt(e.m * 0.9)} a month`
                    : 'a month'}{' '}
                  · +16% VAT
                </div>
              </div>
              <div className="line">
                <span>Setup</span>
                <span>
                  {e.setup === 0 ? (
                    'Free'
                  ) : e.setupFree ? (
                    <>
                      <s>{fmt(e.setup)}</s> Free
                    </>
                  ) : (
                    fmt(e.setup)
                  )}
                </span>
              </div>
              {e.note && <p className="sub">{e.note}</p>}
              <p className="sub">Nothing to pay for 30 days.</p>
              <Link className="btn btn-go" to={calcLink()}>
                Start with this plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Setup</span>
            <h2>Do it yourself, or we do it.</h2>
          </div>
          <div className="pk">
            <div>
              <b>Self-setup</b>
              <span className="fee">Free</span>
              <span>Guided wizard and help articles.</span>
            </div>
            <div>
              <b>Starter, remote</b>
              <span className="fee">KES 5,000</span>
              <span>Install, 200 products imported, 1 hour training.</span>
            </div>
            <div>
              <b>Business, on-site</b>
              <span className="fee">KES 15,000</span>
              <span>Data migration, 1 day training, eTIMS activation.</span>
            </div>
            <div>
              <b>Pro project</b>
              <span className="fee">KES 35,000</span>
              <span>Chart of accounts mapping. +10,000 per extra branch.</span>
            </div>
          </div>
          <p className="mini" style={{ marginTop: 12 }}>
            Starter and Business setup are free when you pay yearly. Travel
            outside Nairobi at cost. Bring your own printer, drawer and scanner.
          </p>
        </div>
      </section>

      <section className="section tight" id="billing">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Billing &amp; questions</span>
            <h2 style={{ marginTop: 12 }}>Quick answers.</h2>
            <div className="cta-row" style={{ marginTop: 22 }}>
              <Link className="btn btn-go" to="/get-started">
                Start free month
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Talk to sales
              </Link>
            </div>
          </div>
          <div className="faq">
            <details open>
              <summary>Cloud or on-premise?</summary>
              <p>
                On-premise runs on your branch computer and works offline. Cloud
                works from anywhere with automatic backups, for KES 500 more per
                branch.
              </p>
            </details>
            <details>
              <summary>What&apos;s charged per branch?</summary>
              <p>
                Only Duka. Pesa, Mteja, Bandu and Dala are one price per
                business. Bandu goes by staff count and Dala by number of units.
              </p>
            </details>
            <details>
              <summary>How do I pay?</summary>
              <p>
                We send an eTIMS invoice each billing period, payable by bank
                transfer. You get 7 days&apos; grace after a missed payment.
              </p>
            </details>
            <details>
              <summary>Can I change plans?</summary>
              <p>Any time. The new price starts on your next billing date.</p>
            </details>
            <details>
              <summary>Clinics and pharmacies?</summary>
              <p>
                Yes. Switch Duka to Hospital mode in shop settings for patients,
                lab and batch tracking.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
};

export default PricingPage;
