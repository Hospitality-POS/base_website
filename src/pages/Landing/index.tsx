import { Link } from '@umijs/max';
import React, { useMemo, useRef, useState } from 'react';

import SEO from '@/components/SEO';
import { displayName, productByKey } from '@/constants/site';

/** Decorative QR pattern for the eTIMS block on the sample receipt. */
const Qr: React.FC = () => {
  const cells = useMemo(() => {
    const out: [number, number][] = [];
    let s = 7;
    for (let y = 0; y < 21; y++)
      for (let x = 0; x < 21; x++) {
        if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12))
          continue;
        s = (s * 9301 + 49297) % 233280;
        if (s / 233280 > 0.52) out.push([x, y]);
      }
    return out;
  }, []);
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#1b1b1b" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#1b1b1b" />
    </g>
  );
  return (
    <svg viewBox="0 0 21 21" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="21" height="21" fill="#fff" />
      {cells.map(([x, y]) => (
        <rect
          key={`${x}.${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill="#1b1b1b"
        />
      ))}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  );
};

const SLUG: Record<string, string> = {
  retail: 'retail',
  food: 'restaurants',
  hotel: 'hotels',
  health: 'clinics',
  wholesale: 'wholesale',
};

const IND = [
  {
    k: 'retail',
    t: 'Retail',
    h: 'Count stock once. Sell it everywhere.',
    p: 'From one kiosk to a chain, every branch shares one stock count.',
    f: [
      ['Barcode tills', 'Scan, price check, discount'],
      ['Branch transfers', 'With a delivery note'],
      ['Low-stock alerts', 'Per item, per branch'],
      ['Web store', 'Sells from the same stock'],
    ],
  },
  {
    k: 'food',
    t: 'Restaurants',
    h: 'Table to kitchen ticket in one tap.',
    p: 'Waiters order on a phone. Tickets print at the right station.',
    f: [
      ['Table plan', 'Zones, status, transfers'],
      ['Kitchen routing', 'Food to kitchen, drinks to bar'],
      ['Recipes', 'Stock drops by ingredient'],
      ['Split bills', 'By item, person or amount'],
    ],
  },
  {
    k: 'hotel',
    t: 'Hotels',
    h: 'Room, restaurant and bar on one bill.',
    p: 'Post meals and drinks to the room and settle at checkout.',
    f: [
      ['Room board', 'Availability and housekeeping'],
      ['Post to room', 'Charges follow the guest'],
      ['Folio billing', 'One invoice per stay'],
      ['Night audit', 'Revenue posted daily'],
    ],
  },
  {
    k: 'health',
    t: 'Clinics',
    h: 'Patients, lab and dispensing together.',
    p: 'Hospital mode adds patient records, lab orders and batch tracking.',
    f: [
      ['Patient records', 'History and visit notes'],
      ['Lab orders', 'Request, capture, print'],
      ['Batch tracking', 'Expiry dates, FEFO'],
      ['Insurance claims', 'By scheme and status'],
    ],
  },
  {
    k: 'wholesale',
    t: 'Wholesale',
    h: 'Price tiers and credit customers.',
    p: 'Trade pricing, pro-formas and credit limits, with an API for your ERP.',
    f: [
      ['Price tiers', 'Retail, wholesale, per customer'],
      ['Quote to invoice', 'Pro-forma to tax invoice'],
      ['Credit control', 'Limits and ageing'],
      ['Purchasing', 'POs and goods received'],
    ],
  },
];
const TYPE: Record<string, string> = {
  retail: 'Retail',
  food: 'Restaurant',
  hotel: 'Hotel',
  health: 'Clinic & Pharmacy',
  wholesale: 'Wholesale',
};

const BOARD = ['duka', 'pesa', 'bandu', 'mteja', 'dala', 'biashara'];

const LandingPage: React.FC = () => {
  const [cur, setCur] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const d = IND[cur];
  const one = productByKey('one');

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n =
      (cur + (e.key === 'ArrowRight' ? 1 : IND.length - 1)) % IND.length;
    setCur(n);
    setTimeout(() => (tabsRef.current?.children[n] as HTMLElement)?.focus(), 0);
  };

  return (
    <>
      <SEO
        title="BasepointCloud — The Operating System for African Commerce"
        description="POS, KRA eTIMS, payroll, accounting, CRM and a staff app for Kenyan businesses. One login, one set of numbers. First month free."
        canonical="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'BasepointCloud',
          url: 'https://basepoint.co.ke',
        }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Achieve More™ · Made in Nairobi</span>
            <h1>
              The till that also <em>does the books.</em>
            </h1>
            <p className="lede">
              POS, KRA eTIMS, payroll, accounting and a staff app for Kenyan
              businesses. One login, one set of numbers.
            </p>
            <div className="cta-row">
              <Link className="btn btn-go" to="/get-started">
                Start your free month
              </Link>
              <Link className="btn btn-ghost" to="/pricing">
                See pricing
              </Link>
            </div>
            <ul className="ticks">
              <li>1 month free</li>
              <li>No card needed</li>
              <li>Cancel anytime</li>
            </ul>
            <div className="proof">
              <div>
                <b>500+</b>
                <span>businesses</span>
              </div>
              <div>
                <b>5M+</b>
                <span>transactions</span>
              </div>
              <div>
                <b>99.9%</b>
                <span>uptime</span>
              </div>
            </div>
          </div>

          <div className="till" aria-label="Example receipt printed by Base">
            <div className="receipt">
              <div className="r-c r-shop">SOBA CAFE</div>
              <div className="r-c r-dim">
                Westlands, Nairobi · PIN P051234567X
              </div>
              <hr className="r-rule" />
              <div className="r-row r-dim">
                <span>Table 7 · Wanjiru</span>
                <span>30/11/26 13:42</span>
              </div>
              <hr className="r-rule" />
              <div className="r-row">
                <span>2 × Flat white</span>
                <span>640.00</span>
              </div>
              <div className="r-row">
                <span>1 × Chicken wrap</span>
                <span>850.00</span>
              </div>
              <div className="r-row">
                <span>1 × Passion juice</span>
                <span>300.00</span>
              </div>
              <div className="r-row">
                <span>1 × Samosa (beef)</span>
                <span>150.00</span>
              </div>
              <hr className="r-rule" />
              <div className="r-row r-dim">
                <span>VAT 16% incl.</span>
                <span>267.59</span>
              </div>
              <div className="r-row r-total">
                <span>TOTAL KES</span>
                <span>1,940.00</span>
              </div>
              <div className="r-row r-dim">
                <span>CASH</span>
                <span>2,000.00</span>
              </div>
              <div className="r-row r-dim">
                <span>CHANGE</span>
                <span>60.00</span>
              </div>
              <hr className="r-rule" />
              <div className="r-etims">
                <Qr />
                <div>
                  <b style={{ fontWeight: 600 }}>KRA eTIMS</b>
                  <small>
                    CU Inv. 0040912000000418
                    <br />
                    Scan to verify with KRA
                  </small>
                </div>
              </div>
              <hr className="r-rule" />
              <div className="r-c r-dim">Asante! Powered by Base</div>
            </div>
            <div className="chip chip-a">
              <i>✓</i>
              <div>
                <b>Stock updated</b>4 items deducted · #418
              </div>
            </div>
            <div className="chip chip-b">
              <i>KDS</i>
              <div>
                <b>Sent to Kitchen</b>Printer 2 · 80mm
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="brands">
        <div className="wrap brands-row">
          <span className="lbl">Trusted by</span>
          {[
            'Nuba Spa',
            'Soba Cafe',
            'Guacca',
            'MamaFua',
            'Yami Cosmetics',
            'BK Phone Repair',
            'StellarCiti',
          ].map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>

      <section className="section" id="products">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">The Base family</span>
            <h2>Start with the till. Add the rest when you need it.</h2>
          </div>
          <div className="board">
            {BOARD.map((k) => {
              const p = productByKey(k);
              return (
                <Link className="cell" to={p.path} key={k}>
                  <span className="tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.short}</p>
                  <span className="from">{p.from}</span>
                  <span className="go">Explore {displayName(p)} →</span>
                </Link>
              );
            })}
            <Link className="cell wide" to={one.path} id="base-one">
              <div>
                <span className="tag">{one.tag}</span>
                <h3>Base One App</h3>
                <p>
                  One app for every staff member. They sign in with your company
                  code and see only the modules their role allows.
                </p>
                <div className="pills">
                  <span>Android</span>
                  <span>Web</span>
                </div>
              </div>
              <ul className="checks two">
                <li>Payslips and leave requests</li>
                <li>Clock in and attendance</li>
                <li>Take orders and sell</li>
                <li>Customer chats and leads</li>
                <li>Password, PIN or 2FA sign-in</li>
                <li>Tabs follow each person&apos;s role</li>
              </ul>
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight" id="industries">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Industries</span>
            <h2>Set up for how you trade.</h2>
          </div>
          <div
            className="tabs"
            role="tablist"
            aria-label="Industries"
            ref={tabsRef}
            onKeyDown={onKey}
          >
            {IND.map((x, i) => (
              <button
                key={x.k}
                className="tab"
                role="tab"
                id={`tab-${x.k}`}
                aria-selected={i === cur}
                tabIndex={i === cur ? 0 : -1}
                onClick={() => setCur(i)}
                type="button"
              >
                {x.t}
              </button>
            ))}
          </div>
          <div className="panel" role="tabpanel" aria-labelledby={`tab-${d.k}`}>
            <div>
              <span className="eyebrow">{d.t}</span>
              <h3>{d.h}</h3>
              <p>{d.p}</p>
              <div className="cta-row" style={{ marginTop: 22 }}>
                <Link className="btn btn-ghost" to={`/industries/${SLUG[d.k]}`}>
                  See Base for {d.t.toLowerCase()}
                </Link>
                <Link
                  className="btn btn-ghost"
                  to={`/get-started?product=duka&type=${encodeURIComponent(
                    TYPE[d.k],
                  )}`}
                >
                  Start as {d.t.toLowerCase()}
                </Link>
              </div>
            </div>
            <ul className="feat">
              {d.f.map(([b, s]) => (
                <li key={b}>
                  <b>{b}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section tight" id="kenya">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Compliance &amp; control</span>
            <h2>Kenya&apos;s rules, handled.</h2>
          </div>
          <div className="three">
            <div className="card">
              <span className="eyebrow">End of day</span>
              <h3>Totals that match the drawer</h3>
              <p>
                Record how each sale was settled: cash, card or bank. Base keeps
                the totals per cashier; your bank or card provider handles the
                money.
              </p>
            </div>
            <div className="card">
              <span className="eyebrow">KRA eTIMS</span>
              <h3>Tax invoice on every receipt</h3>
              <p>
                Each sale is signed and sent to KRA as it happens. The QR code
                prints on the receipt.
              </p>
              <Link
                to="/etims"
                style={{
                  fontWeight: 600,
                  color: 'var(--brand-ink)',
                  textDecoration: 'none',
                }}
              >
                How eTIMS works on Base →
              </Link>
            </div>
            <div className="card">
              <span className="eyebrow">Payroll</span>
              <h3>Statutory deductions done</h3>
              <table className="ledger" aria-label="Example payslip deductions">
                <tbody>
                  <tr>
                    <td>Gross pay</td>
                    <td>65,000.00</td>
                  </tr>
                  <tr>
                    <td>PAYE</td>
                    <td>−11,015.30</td>
                  </tr>
                  <tr>
                    <td>NSSF</td>
                    <td>−3,900.00</td>
                  </tr>
                  <tr>
                    <td>SHIF 2.75%</td>
                    <td>−1,787.50</td>
                  </tr>
                  <tr>
                    <td>Housing Levy 1.5%</td>
                    <td>−975.00</td>
                  </tr>
                  <tr>
                    <td>Net pay</td>
                    <td>47,322.20</td>
                  </tr>
                </tbody>
              </table>
              <p className="mini">Example payslip.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap split">
          <div>
            <span className="eyebrow">At the counter</span>
            <h2 style={{ marginTop: 12 }}>
              Keeps selling when the internet drops.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              Tills work offline and sync later. The Base print agent sends each
              ticket to the right printer.
            </p>
            <ol className="steps">
              <li>
                <div>
                  <b>Plug in the printer</b>
                  <span>USB or network, 80mm or 58mm thermal.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Run the setup wizard</b>
                  <span>It finds the device for you.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Route by station</b>
                  <span>Food to the kitchen, drinks to the bar.</span>
                </div>
              </li>
            </ol>
          </div>
          <div
            className="console"
            role="img"
            aria-label="Print agent log routing tickets to kitchen and bar printers"
          >
            <div className="console-head">
              <span>Base print agent</span>
              <span>v0.12.1 · online</span>
            </div>
            <div>
              <span className="d">13:41:58</span> <span className="ok">✓</span>{' '}
              Found EPSON TM-T20III at 192.168.1.42
            </div>
            <div>
              <span className="d">13:41:58</span> <span className="ok">✓</span>{' '}
              Found XP-80C on USB001
            </div>
            <div>
              <span className="d">13:42:03</span> Order #418 · Table 7 · 4 items
            </div>
            <div>
              <span className="d">13:42:03</span> <span className="ok">→</span>{' '}
              Kitchen Chicken wrap, Samosa
            </div>
            <div>
              <span className="d">13:42:03</span> <span className="ok">→</span>{' '}
              Bar Flat white ×2, Passion juice
            </div>
            <div>
              <span className="d">13:42:31</span> <span className="w">!</span>{' '}
              Network lost · 2 orders queued
            </div>
            <div>
              <span className="d">13:43:10</span> <span className="ok">✓</span>{' '}
              Back online · synced, 0 duplicates
            </div>
            <div>
              <span className="d">13:44:55</span> <span className="ok">→</span>{' '}
              Counter Receipt #418 · eTIMS signed
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
