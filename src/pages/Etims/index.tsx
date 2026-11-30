import { Link } from '@umijs/max';
import React from 'react';

import { Screen } from '@/components/ProductPage';
import SEO from '@/components/SEO';

const ETIMS_SCREEN = {
  title: 'eTIMS · Westlands branch',
  kpis: [
    ['Receipts today', '63'],
    ['Signed', '63', '100%'],
    ['Queued', '0'],
  ] as [string, string, string?][],
  rows: [
    ['Receipt #418 · KES 1,940', 'Signed', 'ok'],
    ['Credit note for #402', 'Signed', 'ok'],
    ['VAT 16% this month', '412,880'],
    ['KRA PIN on file', 'P051234567X'],
  ] as [string, string, ('ok' | 'warn')?][],
};

const EtimsPage: React.FC = () => (
  <>
    <SEO
      title="KRA eTIMS POS and Statutory Payroll in Kenya | Base"
      description="Base signs every sale with KRA eTIMS and prints the QR code on the receipt, handles VAT-inclusive or exclusive pricing, and calculates PAYE, NSSF, SHIF and Housing Levy."
      canonical="/etims"
    />

    <section className="p-hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <nav
            className="crumbs"
            aria-label="Breadcrumb"
            style={{ marginBottom: 0 }}
          >
            <Link to="/">Base</Link>
            <span>/</span>
            <span>eTIMS &amp; compliance</span>
          </nav>
          <span className="eyebrow">KRA eTIMS · VAT · statutory payroll</span>
          <h1>
            Every receipt <em>KRA-ready.</em>
          </h1>
          <p className="lede">
            Each sale is signed with KRA eTIMS as it happens, and the
            verification QR code prints on the receipt. Payroll deductions
            follow current KRA and SHA rates.
          </p>
          <div className="cta-row">
            <Link className="btn btn-go" to="/get-started?product=duka">
              Start free for 30 days
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Ask about eTIMS
            </Link>
          </div>
          <ul className="ticks">
            <li>Included from Duka Business</li>
            <li>KES 500 / branch on Starter</li>
          </ul>
        </div>
        <Screen screen={ETIMS_SCREEN} />
      </div>
    </section>

    <section className="section tight">
      <div className="wrap split" style={{ alignItems: 'start' }}>
        <div>
          <span className="eyebrow">How it works</span>
          <h2 style={{ marginTop: 12 }}>Switched on during setup.</h2>
          <p className="lede" style={{ marginTop: 14 }}>
            Nothing changes at the till. Cashiers sell as usual and Base handles
            the signing.
          </p>
          <ol className="steps">
            <li>
              <div>
                <b>Share your KRA details</b>
                <span>
                  Your KRA PIN and eTIMS registration, when you sign up or
                  later.
                </span>
              </div>
            </li>
            <li>
              <div>
                <b>We activate each branch</b>
                <span>eTIMS is switched on per branch during setup.</span>
              </div>
            </li>
            <li>
              <div>
                <b>Every sale is signed</b>
                <span>Receipts and credit notes go to KRA as they happen.</span>
              </div>
            </li>
            <li>
              <div>
                <b>The QR prints on the receipt</b>
                <span>
                  Customers can scan it to verify the invoice with KRA.
                </span>
              </div>
            </li>
          </ol>
        </div>
        <div className="till" aria-label="Example eTIMS receipt footer">
          <div
            className="receipt"
            style={{ transform: 'none', animation: 'none' }}
          >
            <div className="r-c r-shop">SOBA CAFE</div>
            <div className="r-c r-dim">PIN P051234567X</div>
            <hr className="r-rule" />
            <div className="r-row">
              <span>Total excl. VAT</span>
              <span>1,672.41</span>
            </div>
            <div className="r-row">
              <span>VAT 16%</span>
              <span>267.59</span>
            </div>
            <div className="r-row r-total">
              <span>TOTAL KES</span>
              <span>1,940.00</span>
            </div>
            <hr className="r-rule" />
            <div className="r-row r-dim">
              <span>CU serial</span>
              <span>KRACU0400091</span>
            </div>
            <div className="r-row r-dim">
              <span>CU invoice no.</span>
              <span>0040912000000418</span>
            </div>
            <div className="r-row r-dim">
              <span>Signed</span>
              <span>30/11/26 13:42</span>
            </div>
            <hr className="r-rule" />
            <div className="r-c r-dim">Scan the QR code to verify with KRA</div>
          </div>
        </div>
      </div>
    </section>

    <section className="section tight">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">What&apos;s covered</span>
          <h2>Tax and payroll, handled in the product.</h2>
        </div>
        <div className="fgrid3">
          <div>
            <span className="n">01</span>
            <h3>eTIMS receipts</h3>
            <p>
              Every sale signed and the QR code printed, with no extra step at
              the till.
            </p>
          </div>
          <div>
            <span className="n">02</span>
            <h3>Refunds</h3>
            <p>Refunds are recorded against the original receipt.</p>
          </div>
          <div>
            <span className="n">03</span>
            <h3>VAT-inclusive or exclusive</h3>
            <p>
              Choose whether shelf prices include VAT. Receipts show the split
              either way.
            </p>
          </div>
          <div>
            <span className="n">04</span>
            <h3>VAT in the books</h3>
            <p>VAT from every sale posts to Pesa with the sale.</p>
          </div>
          <div>
            <span className="n">05</span>
            <h3>Statutory payroll</h3>
            <p>PAYE, NSSF, SHIF, Housing Levy and NITA calculated in Bandu.</p>
          </div>
          <div>
            <span className="n">06</span>
            <h3>Our invoices too</h3>
            <p>Every invoice we send you is issued through eTIMS.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section tight">
      <div className="wrap split">
        <div>
          <span className="eyebrow">Payroll</span>
          <h2 style={{ marginTop: 12 }}>Deductions worked out for you.</h2>
          <p className="lede" style={{ marginTop: 14 }}>
            Bandu applies the current KRA and SHA tables every month and sends
            each payslip to Base One App.
          </p>
          <div className="cta-row" style={{ marginTop: 20 }}>
            <Link className="btn btn-ghost" to="/base-bandu">
              See Base Bandu
            </Link>
          </div>
        </div>
        <div className="card">
          <span className="eyebrow">Example payslip</span>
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
        </div>
      </div>
    </section>

    <section className="section tight">
      <div className="wrap">
        <p className="callout-wide">
          <b>Base does not process payments.</b> Your customers pay you the way
          they do today. Base records how each sale was settled so your totals,
          tax and books stay accurate.
        </p>
      </div>
    </section>

    <section className="section tight">
      <div className="wrap split" style={{ alignItems: 'start' }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <span className="eyebrow">Questions</span>
          <h2>About eTIMS on Base.</h2>
        </div>
        <div className="faq">
          <details open>
            <summary>Do I need eTIMS?</summary>
            <p>
              KRA requires tax invoices to be issued through eTIMS. Check your
              own obligations with KRA or your tax adviser.
            </p>
          </details>
          <details>
            <summary>Which plans include it?</summary>
            <p>
              Duka Business, Pro and Enterprise include eTIMS. On Starter it is
              KES 500 per branch a month.
            </p>
          </details>
          <details>
            <summary>What if the internet drops?</summary>
            <p>
              The till keeps selling. Receipts are signed and sent once the
              connection returns.
            </p>
          </details>
          <details>
            <summary>Can you activate it for me?</summary>
            <p>
              Yes. eTIMS activation is part of the Business setup package, or we
              guide you through it remotely.
            </p>
          </details>
        </div>
      </div>
    </section>
  </>
);

export default EtimsPage;
