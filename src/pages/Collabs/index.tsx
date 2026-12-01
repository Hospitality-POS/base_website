import { Link } from '@umijs/max';
import React, { useEffect, useState } from 'react';

import SEO from '@/components/SEO';
import { SIGNUP_API, waLink } from '@/constants/site';

const DEFAULT_RATE = 10;

const normPhone = (s: string) => {
  let d = String(s).replace(/\D/g, '');
  if (d.startsWith('0') && d.length === 10) d = `254${d.slice(1)}`;
  else if (d.length === 9 && /^[17]/.test(d)) d = `254${d}`;
  return /^254[17]\d{8}$/.test(d) ? d : null;
};

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  id_number: '',
  company: '',
  town: '',
  kra_pin: '',
  how_they_sell: '',
  payout_method: 'mobile',
  payout_details: '',
  terms: false,
};

const CollabsPage: React.FC = () => {
  const [rate, setRate] = useState<number>(DEFAULT_RATE);
  const [f, setF] = useState(EMPTY);
  const [honeypot, setHoneypot] = useState('');
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [apiErr, setApiErr] = useState('');

  useEffect(() => {
    fetch(`${SIGNUP_API}/api/collabs/programme`)
      .then((r) => (r.ok ? r.json() : null))
      .then((b) => {
        const v = Number(b?.data?.default_commission_rate);
        if (v > 0) setRate(v);
      })
      .catch(() => undefined);
  }, []);

  const up = (k: keyof typeof EMPTY, v: any) => {
    setF((s) => ({ ...s, [k]: v }));
    if (errs[k]) setErrs((e) => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().split(/\s+/).length < 2)
      e.name = 'Enter your first and last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
      e.email = 'Enter a valid email address.';
    if (!normPhone(f.phone))
      e.phone = 'Enter a Kenyan mobile number, like 0712 345 678.';
    if (!/^\d{6,10}$/.test(f.id_number.replace(/\s/g, '')))
      e.id_number = 'Enter your national ID number.';
    if (f.kra_pin && !/^[AP]\d{9}[A-Z]$/i.test(f.kra_pin.trim()))
      e.kra_pin = 'A KRA PIN looks like A012345678Z.';
    if (!f.terms) e.terms = 'Tick the box to accept the Collabs terms.';
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    setApiErr('');
    try {
      if (honeypot) {
        setDone(true);
        return;
      }
      const res = await fetch(`${SIGNUP_API}/api/collabs/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(),
          email: f.email.trim(),
          phone: normPhone(f.phone),
          id_number: f.id_number.replace(/\s/g, ''),
          company: f.company.trim(),
          town: f.town.trim(),
          kra_pin: f.kra_pin.trim().toUpperCase(),
          how_they_sell: f.how_they_sell.trim(),
          payout_method: f.payout_method,
          payout_details: f.payout_details.trim(),
          terms_accepted: f.terms,
          company_website: honeypot,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(
          body?.details ||
            body?.message ||
            `The server answered ${res.status}.`,
        );
      setDone(true);
    } catch (err: any) {
      setApiErr(
        err?.name === 'TypeError'
          ? 'We could not reach our servers.'
          : err?.message || 'We could not send your application.',
      );
    } finally {
      setBusy(false);
    }
  };

  const wa = waLink(
    `Hi Base, I'd like to join Collabs.\nName: ${f.name}\nCompany: ${f.company}\nTown: ${f.town}\nPhone: ${f.phone}\nEmail: ${f.email}`,
  );
  const field = (
    k: keyof typeof EMPTY,
    label: React.ReactNode,
    input: React.ReactNode,
    full = false,
  ) => (
    <div className={`field${full ? ' full' : ''}${errs[k] ? ' bad' : ''}`}>
      <label htmlFor={`cb-${k}`}>{label}</label>
      {input}
      {errs[k] && <span className="err">{errs[k]}</span>}
    </div>
  );

  return (
    <>
      <SEO
        title="Base Collabs | Earn recurring commission selling Base"
        description={`Join Base Collabs and earn ${rate}% of every paid invoice from the businesses you bring to Base, for as long as they stay active.`}
        canonical="/collabs"
      />

      <section className="p-hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Base Collabs · Partner programme</span>
            <h1>
              Bring businesses to Base. <em>Earn every month.</em>
            </h1>
            <p className="lede">
              Earn {rate}% of every paid invoice from the clients you bring, for
              as long as they stay active. Follow up your clients and your
              earnings in your own Collabs portal.
            </p>
            <div className="cta-row">
              <a className="btn btn-go" href="#apply">
                Apply to join
              </a>
              <Link className="btn btn-ghost" to="/pricing">
                See what clients pay
              </Link>
            </div>
            <ul className="ticks">
              <li>{rate}% recurring commission</li>
              <li>Your own referral link</li>
              <li>Free to join</li>
            </ul>
          </div>
          <div className="screen" aria-label="Example Collabs earnings">
            <div className="screen-bar">
              <i />
              <i />
              <i />
              <span>Collabs portal · Example</span>
            </div>
            <div className="screen-body">
              <div className="kpis">
                <div className="kpi">
                  <span>Active clients</span>
                  <b>12</b>
                </div>
                <div className="kpi">
                  <span>This month</span>
                  <b>
                    {Math.round(12 * 3500 * (rate / 100)).toLocaleString(
                      'en-KE',
                    )}
                  </b>
                </div>
                <div className="kpi">
                  <span>Balance owed</span>
                  <b>
                    {Math.round(12 * 3500 * (rate / 100) * 2).toLocaleString(
                      'en-KE',
                    )}
                  </b>
                </div>
              </div>
              <div className="rows">
                <div>
                  <span>Soba Cafe · Duka Business</span>
                  <span className="state">Active</span>
                </div>
                <div>
                  <span>Yaya Cosmetics · awaiting activation</span>
                  <span className="state warn">Pending</span>
                </div>
                <div>
                  <span>Commission on KES 3,500 invoice</span>
                  <span>{((3500 * rate) / 100).toLocaleString('en-KE')}</span>
                </div>
              </div>
              <p className="mini">
                Example: 12 clients on Duka Business (cloud), KES 3,500 each a
                month.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Four steps from introduction to income.</h2>
          </div>
          <ol className="day">
            <li>
              <span className="t">1</span>
              <b>Apply</b>
              <span>
                Fill in the form below. We review applications within two
                working days.
              </span>
            </li>
            <li>
              <span className="t">2</span>
              <b>Get your link</b>
              <span>
                Once approved you get a portal login, a referral code and a link
                to share.
              </span>
            </li>
            <li>
              <span className="t">3</span>
              <b>Bring clients</b>
              <span>
                Clients sign up with your link, or you add them in your portal.
                Base activates each account.
              </span>
            </li>
            <li>
              <span className="t">4</span>
              <b>Earn</b>
              <span>
                You earn {rate}% of every invoice they pay, excluding VAT, while
                they stay active. Base pays out what you are owed.
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who it suits</span>
            <h2>Made for people who already know businesses.</h2>
          </div>
          <div className="three">
            <div className="card">
              <h3>IT and POS suppliers</h3>
              <p>
                Bundle Base with the printers, tills and networks you already
                install.
              </p>
            </div>
            <div className="card">
              <h3>Accountants and tax agents</h3>
              <p>
                Move clients onto clean books and eTIMS, and earn while they
                grow.
              </p>
            </div>
            <div className="card">
              <h3>Consultants and sales agents</h3>
              <p>
                Introduce shops, restaurants, hotels and clinics in your area.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight" id="apply">
        <div className="wrap">
          <div className="onb">
            <div>
              <form className="formcard" onSubmit={submit} noValidate>
                {done ? (
                  <section className="done-box">
                    <div className="tick" aria-hidden="true">
                      ✓
                    </div>
                    <h2>Thanks, {f.name.split(' ')[0] || 'we have it'}.</h2>
                    <p style={{ color: 'var(--ink-2)' }}>
                      We review every Collabs application, usually within two
                      working days. Once approved we email your portal login and
                      your referral link to <b>{f.email}</b>.
                    </p>
                  </section>
                ) : (
                  <>
                    <h2>Apply to join Collabs.</h2>
                    <input
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      style={{
                        position: 'absolute',
                        left: '-9999px',
                        width: 1,
                        height: 1,
                        opacity: 0,
                      }}
                    />
                    <div className="fgrid">
                      {field(
                        'name',
                        'Full name',
                        <input
                          id="cb-name"
                          type="text"
                          autoComplete="name"
                          value={f.name}
                          onChange={(e) => up('name', e.target.value)}
                        />,
                      )}
                      {field(
                        'company',
                        <>
                          Company <span className="hint">(optional)</span>
                        </>,
                        <input
                          id="cb-company"
                          type="text"
                          autoComplete="organization"
                          value={f.company}
                          onChange={(e) => up('company', e.target.value)}
                        />,
                      )}
                      {field(
                        'email',
                        'Email',
                        <input
                          id="cb-email"
                          type="email"
                          autoComplete="email"
                          value={f.email}
                          onChange={(e) => up('email', e.target.value)}
                        />,
                      )}
                      {field(
                        'phone',
                        'Phone',
                        <input
                          id="cb-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="0712 345 678"
                          value={f.phone}
                          onChange={(e) => up('phone', e.target.value)}
                        />,
                      )}
                      {field(
                        'id_number',
                        'National ID number',
                        <input
                          id="cb-id_number"
                          type="text"
                          inputMode="numeric"
                          value={f.id_number}
                          onChange={(e) => up('id_number', e.target.value)}
                        />,
                      )}
                      {field(
                        'kra_pin',
                        <>
                          KRA PIN <span className="hint">(optional)</span>
                        </>,
                        <input
                          id="cb-kra_pin"
                          type="text"
                          maxLength={11}
                          style={{ textTransform: 'uppercase' }}
                          value={f.kra_pin}
                          onChange={(e) => up('kra_pin', e.target.value)}
                        />,
                      )}
                      {field(
                        'town',
                        'Town',
                        <input
                          id="cb-town"
                          type="text"
                          value={f.town}
                          onChange={(e) => up('town', e.target.value)}
                        />,
                      )}
                      {field(
                        'payout_method',
                        'How should we pay you?',
                        <select
                          id="cb-payout_method"
                          value={f.payout_method}
                          onChange={(e) => up('payout_method', e.target.value)}
                        >
                          <option value="mobile">Mobile money</option>
                          <option value="bank">Bank transfer</option>
                          <option value="other">Other</option>
                        </select>,
                      )}
                      {field(
                        'payout_details',
                        <>
                          Payout details{' '}
                          <span className="hint">
                            (number or bank and account)
                          </span>
                        </>,
                        <input
                          id="cb-payout_details"
                          type="text"
                          value={f.payout_details}
                          onChange={(e) => up('payout_details', e.target.value)}
                        />,
                        true,
                      )}
                      {field(
                        'how_they_sell',
                        <>
                          How will you find clients?{' '}
                          <span className="hint">(optional)</span>
                        </>,
                        <textarea
                          id="cb-how_they_sell"
                          value={f.how_they_sell}
                          onChange={(e) => up('how_they_sell', e.target.value)}
                        />,
                        true,
                      )}
                    </div>
                    <div
                      className={`field${errs.terms ? ' bad' : ''}`}
                      style={{ marginTop: 14 }}
                    >
                      <span className="toggle">
                        <input
                          id="cb-terms"
                          type="checkbox"
                          checked={f.terms}
                          onChange={(e) => up('terms', e.target.checked)}
                        />
                        <label htmlFor="cb-terms">
                          I agree to the Collabs terms: commission is earned on
                          paid invoices of active clients I refer, and Base may
                          review or end the partnership. See also the{' '}
                          <Link to="/terms">Terms</Link> and{' '}
                          <Link to="/privacy">Privacy Policy</Link>.
                        </label>
                      </span>
                      {errs.terms && <span className="err">{errs.terms}</span>}
                    </div>
                    {apiErr && (
                      <div className="callout bad" role="alert">
                        <b>We couldn&apos;t send your application.</b> {apiErr}{' '}
                        Try again, or send it on WhatsApp.{' '}
                        <a
                          href={wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="linkbtn"
                        >
                          Send on WhatsApp
                        </a>
                      </div>
                    )}
                    <div className="f-actions">
                      <span className="mini">
                        We use these details to set up your Collabs account and
                        pay you.
                      </span>
                      <button
                        type="submit"
                        className="btn btn-go"
                        disabled={busy}
                      >
                        {busy ? 'Sending…' : 'Apply to join'}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
            <aside className="side">
              <div className="sum">
                <span className="eyebrow">Your commission</span>
                <div className="big">{rate}%</div>
                <div className="sub">
                  of every paid invoice, excluding VAT, while the client stays
                  active
                </div>
                <div className="line">
                  <span>Client on Duka Business</span>
                  <span>
                    KES {((3500 * rate) / 100).toLocaleString('en-KE')} / month
                  </span>
                </div>
                <div className="line">
                  <span>Client on Pesa Starter</span>
                  <span>
                    KES {((1500 * rate) / 100).toLocaleString('en-KE')} / month
                  </span>
                </div>
                <div className="line" style={{ border: 0 }}>
                  <span>5 of each</span>
                  <span>
                    KES{' '}
                    {(((5 * 3500 + 5 * 1500) * rate) / 100).toLocaleString(
                      'en-KE',
                    )}{' '}
                    / month
                  </span>
                </div>
              </div>
              <div
                className="faq"
                style={{
                  background: 'var(--surface)',
                  borderRadius: 20,
                  padding: '4px 20px',
                }}
              >
                <details open>
                  <summary>When do I get paid?</summary>
                  <p>
                    Commission builds up as your clients pay. Base pays out what
                    you are owed and records each payment in your portal.
                  </p>
                </details>
                <details>
                  <summary>Can I activate clients myself?</summary>
                  <p>
                    You can add clients, but Base reviews and activates every
                    account.
                  </p>
                </details>
                <details>
                  <summary>Does it cost anything?</summary>
                  <p>No. Joining Collabs is free.</p>
                </details>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default CollabsPage;
