import { Link, useSearchParams } from '@umijs/max';
import React, { useEffect, useMemo, useState } from 'react';

import SEO from '@/components/SEO';
import { planRef, useLivePlans } from '@/constants/livePlans';
import {
  BANDU,
  bandu,
  BUSINESS_TYPES,
  cap,
  DALA,
  dala,
  DUKA,
  DukaKey,
  estimate,
  fmt,
  Host,
  SETUP,
  SIGNUP_API,
  waLink,
} from '@/constants/site';
import { clearReferral, getReferral } from '@/utils/referral';

const DRAFT = 'base-onboarding-v2';
const CHECKS = 'base-checklist';

const DEFAULTS = {
  duka: true,
  dukaPlan: 'business',
  pesa: true,
  pesaPlan: 'free',
  bandu: false,
  banduPlan: 'free',
  mteja: false,
  mtejaPlan: 'starter',
  dala: false,
  dalaPlan: 'starter',
  host: 'cl' as Host,
  br: '1',
  cycle: 'Monthly',
  setup: 'none',
  name: '',
  type: '',
  // What the business is, when "Other" is the type
  typeOther: '',
  size: 'Small',
  street: '',
  city: 'Nairobi',
  notes: '',
  vat: false,
  vatMode: 'INCLUSIVE',
  rate: '16',
  pin: '',
  etims: true,
  owner: '',
  role: 'Owner',
  email: '',
  phone: '',
  heard: '',
  terms: false,
};
type Form = typeof DEFAULTS;
type ProductKey = 'duka' | 'pesa' | 'bandu' | 'mteja' | 'dala';
const KEYS: ProductKey[] = ['duka', 'pesa', 'bandu', 'mteja', 'dala'];
const PRODUCTS: {
  k: ProductKey;
  n: string;
  t: string;
  plans: [string, string][];
}[] = [
  {
    k: 'duka',
    n: 'Base Duka',
    t: 'POS & inventory',
    plans: [
      ['starter', 'Starter'],
      ['business', 'Business'],
      ['pro', 'Pro'],
    ],
  },
  {
    k: 'pesa',
    n: 'Base Pesa',
    t: 'Accounting',
    plans: [
      ['free', 'Free'],
      ['starter', 'Starter'],
      ['business', 'Business'],
      ['pro', 'Pro'],
    ],
  },
  {
    k: 'bandu',
    n: 'Base Bandu',
    t: 'HR & payroll',
    plans: BANDU.map((b) => [b.k, `${b.n} · ${b.min}–${b.max} staff`]),
  },
  {
    k: 'mteja',
    n: 'Base Mteja',
    t: 'CRM & WhatsApp',
    plans: [
      ['starter', 'Starter'],
      ['business', 'Business'],
      ['pro', 'Pro'],
    ],
  },
  {
    k: 'dala',
    n: 'Base Dala',
    t: 'Property',
    plans: DALA.map((d) => [d.k, `${d.n} · ${d.min}–${d.max} units`]),
  },
];
const STEPS = ['Plan', 'Business', 'Tax', 'You', 'Review'];

const load = (): Form | null => {
  try {
    return JSON.parse(localStorage.getItem(DRAFT) || 'null');
  } catch {
    return null;
  }
};
const save = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
};

const normPhone = (s: string) => {
  let d = String(s).replace(/\D/g, '');
  if (d.startsWith('0') && d.length === 10) d = `254${d.slice(1)}`;
  else if (d.length === 9 && /^[17]/.test(d)) d = `254${d}`;
  return /^254[17]\d{8}$/.test(d) ? d : null;
};
const prettyPhone = (d: string | null) =>
  d ? `+${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}` : '';
const addDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const Field: React.FC<{
  id: string;
  label: React.ReactNode;
  err?: string;
  hint?: string;
  full?: boolean;
  children: React.ReactNode;
}> = ({ id, label, err, hint, full, children }) => (
  <div className={`field${full ? ' full' : ''}${err ? ' bad' : ''}`}>
    <label htmlFor={id}>{label}</label>
    {children}
    {hint && <span className="hint">{hint}</span>}
    {err && (
      <span className="err" id={`${id}-err`}>
        {err}
      </span>
    )}
  </div>
);

const GetStarted: React.FC = () => {
  const [params] = useSearchParams();
  const live = useLivePlans();
  const [f, setF] = useState<Form>(DEFAULTS);
  const [step, setStep] = useState(0);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  // Collabs referral: code from ?ref= (kept 30 days) and the partner's name
  const [referral, setReferral] = useState<{
    code: string;
    name?: string;
  } | null>(null);
  useEffect(() => {
    const code = getReferral();
    if (!code) return;
    setReferral({ code });
    fetch(`${SIGNUP_API}/api/collabs/code/${encodeURIComponent(code)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((b) => b?.data?.name && setReferral({ code, name: b.data.name }))
      .catch(() => undefined);
  }, []);
  const [apiErr, setApiErr] = useState('');
  const [done, setDone] = useState<{ ref: string; at: string } | null>(null);
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  // Restore a saved draft, then apply anything passed in the link.
  useEffect(() => {
    const next: Form = { ...DEFAULTS, ...(load() || {}) };
    const p = params.get('product');
    if (p && (KEYS as string[]).includes(p)) {
      KEYS.forEach((k) => ((next as any)[k] = k === p));
      const plan = params.get('plan');
      if (plan) (next as any)[`${p}Plan`] = plan;
    }
    KEYS.forEach((k) => {
      const v = params.get(k);
      if (v !== null && !p) {
        (next as any)[k] = !!v;
        if (v) (next as any)[`${k}Plan`] = v;
      }
    });
    const host = params.get('host');
    if (host === 'cl' || host === 'op') next.host = host;
    const cycle = params.get('cycle');
    if (cycle === 'Monthly' || cycle === 'Yearly') next.cycle = cycle;
    const br = params.get('br');
    if (br) next.br = br;
    const setup = params.get('setup');
    if (setup && SETUP[setup]) next.setup = setup;
    const type = params.get('type');
    if (type && BUSINESS_TYPES.includes(type)) next.type = type;
    setF(next);
    try {
      setChecks(JSON.parse(localStorage.getItem(CHECKS) || '{}'));
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => save(DRAFT, f), [f]);

  const up = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    if (errs[k as string]) setErrs((e) => ({ ...e, [k as string]: '' }));
  };

  const est = useMemo(
    () =>
      estimate({
        duka: f.duka ? f.dukaPlan : '',
        host: f.host,
        br: Math.max(1, parseInt(f.br, 10) || 1),
        till: 0,
        pesa: f.pesa ? f.pesaPlan : '',
        mteja: f.mteja ? f.mtejaPlan : '',
        ag: 0,
        bandu: f.bandu ? f.banduPlan : '',
        dala: f.dala ? f.dalaPlan : '',
        setup: SETUP[f.setup].fee,
        y: f.cycle === 'Yearly',
        etims: f.vat && f.etims,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [f, live],
  );

  const chosen = PRODUCTS.filter((p) => f[p.k]);
  const planLabel = (k: ProductKey) =>
    k === 'bandu'
      ? bandu(f.banduPlan).n
      : k === 'dala'
      ? dala(f.dalaPlan).n
      : k === 'duka'
      ? DUKA[f.dukaPlan as DukaKey].n
      : cap((f as any)[`${k}Plan`]);
  const productList = chosen.map((p) => `${p.n} ${planLabel(p.k)}`).join(', ');

  const validate = (i: number) => {
    const e: Record<string, string> = {};
    if (i === 0) {
      if (!chosen.length) e.products = 'Pick at least one product to continue.';
      if (f.duka) {
        const br = parseInt(f.br, 10);
        const max = DUKA[f.dukaPlan as DukaKey].max;
        if (!(br >= 1)) e.br = 'Enter at least 1 branch.';
        else if (br > max)
          e.br = `${DUKA[f.dukaPlan as DukaKey].n} covers up to ${max} branch${
            max > 1 ? 'es' : ''
          }. Choose a bigger plan or fewer branches.`;
      }
    }
    if (i === 1) {
      if (!f.name.trim()) e.name = 'Enter the name customers know you by.';
      if (!f.type) e.type = 'Choose the closest match.';
      else if (f.type === 'Other' && !(f.typeOther || '').trim())
        e.typeOther = 'Tell us what kind of business it is.';
      if (!f.city.trim()) e.city = 'Enter the town your main branch is in.';
    }
    if (i === 2 && f.vat) {
      const pin = f.pin.trim().toUpperCase();
      if (pin && !/^[AP]\d{9}[A-Z]$/.test(pin))
        e.pin =
          'A KRA PIN looks like P051234567X: a letter, 9 digits, a letter.';
      const r = parseFloat(f.rate);
      if (!(r >= 0 && r <= 30)) e.rate = 'Enter a rate between 0 and 30.';
    }
    if (i === 3) {
      if (f.owner.trim().split(/\s+/).length < 2)
        e.owner = 'Enter your first and last name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
        e.email = 'Enter an email like name@business.co.ke.';
      if (!normPhone(f.phone))
        e.phone = 'Enter a Kenyan mobile number, like 0712 345 678.';
    }
    if (i === 4 && !f.terms) e.terms = 'Tick the box to accept the terms.';
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const go = (n: number) => {
    setStep(n);
    setApiErr('');
    document
      .getElementById('onb-top')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // "Other" sends what the visitor typed, for an admin to link to a type
  const businessType =
    f.type === 'Other' ? (f.typeOther || '').trim() || 'Other' : f.type;

  /** Body for POST /tenants/self-signup on the admin API. */
  const payload = () => ({
    name: f.name.trim(),
    email: f.email.trim(),
    phone: normPhone(f.phone),
    owner_name: f.owner.trim(),
    owner_role: f.role,
    business_type: businessType,
    business_size: f.size,
    subscription_cycle: f.cycle,
    address: { street: f.street.trim(), city: f.city.trim(), country: 'Kenya' },
    products: chosen.map((p) => {
      const plan = (f as any)[`${p.k}Plan`];
      const ref = planRef(p.k, plan, f.host);
      return {
        product: p.k,
        plan,
        subscription_id: ref?.id,
        plan_name: ref?.name,
      };
    }),
    hosting: f.host === 'cl' ? 'cloud' : 'on_premise',
    branches: Math.max(1, parseInt(f.br, 10) || 1),
    setup_package: f.setup === 'none' ? '' : SETUP[f.setup].n,
    is_vat_enabled: f.vat,
    vat_pricing_mode: f.vat ? f.vatMode : 'EXCLUSIVE',
    vat_standard_rate: f.vat ? parseFloat(f.rate) : 0,
    kra_pin: f.vat ? f.pin.trim().toUpperCase() : '',
    etims_requested: f.vat && f.etims,
    heard_via: f.heard,
    notes: f.notes.trim(),
    terms_accepted: f.terms,
    company_website: honeypot,
    referral_code: referral?.code || undefined,
  });

  /**
   * Body for the older POST /tenants/new-tenant route, used while
   * /tenants/self-signup is not deployed. Only plain tenant fields are sent;
   * the tenant is saved as pending approval (the model default). Sign-up
   * details without their own field go in additional_info.
   */
  const legacyPayload = () => {
    const p = payload();
    const main = p.products.find((x) => x.product === 'duka') || p.products[0];
    const info = [
      'Self sign-up from the website (awaiting activation)',
      referral?.code
        ? `Referral code: ${referral.code}${
            referral.name ? ` (${referral.name})` : ''
          }`
        : null,
      `Owner: ${p.owner_name} (${p.owner_role})`,
      `Products: ${p.products
        .map((x) => x.plan_name || `${cap(x.product)} ${cap(x.plan)}`)
        .join(', ')}`,
      f.duka
        ? `Duka: ${p.hosting === 'cloud' ? 'cloud' : 'on-premise'}, ${
            p.branches
          } branch(es)`
        : null,
      `Setup: ${p.setup_package || 'Self-setup'}`,
      p.is_vat_enabled
        ? `KRA PIN: ${p.kra_pin || 'pending'} · eTIMS: ${
            p.etims_requested ? 'yes' : 'no'
          }`
        : null,
      p.heard_via ? `Heard via: ${p.heard_via}` : null,
      p.notes ? `Notes: ${p.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return {
      name: p.name,
      email: p.email,
      phone: p.phone,
      business_type: p.business_type,
      business_size: p.business_size,
      subscription_cycle: p.subscription_cycle,
      solution: f.duka ? 'BASE_STORE' : f.pesa ? 'BASE_PESA' : 'BASE_STORE',
      address: p.address,
      is_vat_enabled: p.is_vat_enabled,
      vat_pricing_mode: p.vat_pricing_mode,
      // this route stores the rate as a fraction (0.16)
      vat_standard_rate: p.is_vat_enabled ? p.vat_standard_rate / 100 : 0,
      ...(main?.subscription_id
        ? { subscription_id: main.subscription_id }
        : {}),
      additional_info: info,
    };
  };

  const post = (path: string, data: unknown) =>
    fetch(`${SIGNUP_API}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

  const submit = async () => {
    setBusy(true);
    setApiErr('');
    try {
      // Bots fill the hidden field; show them the end screen without sending.
      if (honeypot) {
        setDone({ ref: '', at: new Date().toLocaleString('en-KE') });
        go(5);
        return;
      }
      let res = await post('/tenants/self-signup', payload());
      if (res.status === 404)
        res = await post('/tenants/new-tenant', legacyPayload());
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        const d = body?.details;
        throw new Error(
          (Array.isArray(d) ? d.join(' ') : d) ||
            body?.message ||
            body?.error ||
            `The server answered ${res.status}.`,
        );
      }
      const now = new Date();
      setDone({
        ref: body?.data?.reference || body?.data?.tenant?.tenant_code || '',
        at: now.toLocaleString('en-KE', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
      try {
        localStorage.removeItem(DRAFT);
        clearReferral();
      } catch {
        /* ignore */
      }
      go(5);
    } catch (err: any) {
      setApiErr(
        err?.name === 'TypeError'
          ? 'We could not reach our servers.'
          : err?.message || 'We could not reach our servers.',
      );
    } finally {
      setBusy(false);
    }
  };

  const onNext = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate(step)) return;
    if (step === 4) submit();
    else go(step + 1);
  };

  const waFallback = waLink(
    `Hi Base, I'd like to open an account.\nBusiness: ${f.name}\nType: ${businessType}\nTown: ${f.city}\nProducts: ${productList}\nOwner: ${f.owner} (${f.role})\nEmail: ${f.email}\nPhone: ${f.phone}`,
  );

  const CHECKLIST: [string, string, string][] = [
    [
      'prod',
      'Prepare your product list',
      'Name, price and stock in Excel or CSV. Import it on day one.',
    ],
    [
      'printer',
      'Note your printer model',
      'The print agent finds USB and network thermal printers.',
    ],
    [
      'pay',
      'List how customers settle sales',
      'Cash, card or bank. We add each as a tender type so your totals add up.',
    ],
    [
      'etims',
      'Keep your KRA eTIMS details handy',
      "Needed to sign receipts, if you're VAT-registered.",
    ],
    [
      'staff',
      'List your staff',
      'Names and roles, plus pay details if you use Bandu.',
    ],
  ];
  const ckDone = CHECKLIST.filter((c) => checks[c[0]]).length;
  const toggleCheck = (k: string, v: boolean) => {
    const n = { ...checks, [k]: v };
    setChecks(n);
    save(CHECKS, n);
  };

  const errSum = Object.values(errs).filter(Boolean).length;
  const rv = (t: string, s: number, rows: [string, string][]) => (
    <div className="rv">
      <div className="rv-h">
        <b>{t}</b>
        <button type="button" className="linkbtn" onClick={() => go(s)}>
          Edit
        </button>
      </div>
      {rows.map(([k, v]) => (
        <div className="kv" key={k}>
          <span>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <SEO
        title="Open your Base account | Free for 30 days"
        description="Sign up for Base Duka, Pesa, Bandu or Mteja in about five minutes. Free for 30 days."
        canonical="/get-started"
      />
      <div className="wrap">
        <div className="page-head" style={{ paddingBottom: 22 }} id="onb-top">
          <span className="eyebrow">Free for 30 days</span>
          <h1>Open your Base account.</h1>
          {referral?.name && (
            <p className="fact" style={{ justifySelf: 'start' }}>
              Referred by {referral.name}
            </p>
          )}
          <p className="lede">
            Five short steps. Your progress is saved on this device.
          </p>
        </div>
        <div className="onb">
          <div>
            <ol className="stepper">
              {STEPS.map((s, i) => (
                <li
                  key={s}
                  className={
                    step === 5 || i < step
                      ? 'done'
                      : i === step
                      ? 'on'
                      : undefined
                  }
                >
                  {s}
                </li>
              ))}
            </ol>
            <form className="formcard" onSubmit={onNext} noValidate>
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
              {step === 0 && (
                <section>
                  <h2>Pick your products.</h2>
                  <div className="pick">
                    {PRODUCTS.map((p) => (
                      <label key={p.k} className={f[p.k] ? 'on' : undefined}>
                        <input
                          type="checkbox"
                          id={`o-${p.k}`}
                          checked={f[p.k]}
                          onChange={(e) => {
                            up(p.k, e.target.checked);
                            setErrs({});
                          }}
                        />
                        <div>
                          <b>{p.n}</b>
                          <span>{p.t}</span>
                        </div>
                        <select
                          id={`o-${p.k}-plan`}
                          aria-label={`${p.n} plan`}
                          value={(f as any)[`${p.k}Plan`]}
                          onChange={(e) =>
                            up(
                              `${p.k}Plan` as keyof Form,
                              e.target.value as never,
                            )
                          }
                        >
                          {p.plans.map(([v, l]) => (
                            <option key={v} value={v}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                  {errs.products && (
                    <p
                      className="err-sum"
                      style={{ color: 'var(--danger)', marginTop: 10 }}
                    >
                      {errs.products}
                    </p>
                  )}
                  <div className="fgrid">
                    {f.duka && (
                      <>
                        <Field id="o-host" label="Where should Duka run?">
                          <select
                            id="o-host"
                            value={f.host}
                            onChange={(e) => up('host', e.target.value as Host)}
                          >
                            <option value="cl">Cloud</option>
                            <option value="op">On-premise</option>
                          </select>
                        </Field>
                        <Field id="o-br" label="Branches" err={errs.br}>
                          <input
                            id="o-br"
                            type="number"
                            min={1}
                            value={f.br}
                            onChange={(e) => up('br', e.target.value)}
                          />
                        </Field>
                      </>
                    )}
                    <Field id="o-cycle" label="Billing">
                      <select
                        id="o-cycle"
                        value={f.cycle}
                        onChange={(e) => up('cycle', e.target.value)}
                      >
                        <option value="Monthly">Monthly</option>
                        <option value="Yearly">Yearly · 10% off</option>
                      </select>
                    </Field>
                    <Field id="o-setup" label="Setup help">
                      <select
                        id="o-setup"
                        value={f.setup}
                        onChange={(e) => up('setup', e.target.value)}
                      >
                        <option value="none">I&apos;ll set it up myself</option>
                        <option value="starter">Starter, remote · 5,000</option>
                        <option value="business">
                          Business, on-site · 15,000
                        </option>
                        <option value="pro">Pro project · 35,000</option>
                      </select>
                    </Field>
                  </div>
                </section>
              )}

              {step === 1 && (
                <section>
                  <h2>About the business.</h2>
                  <div className="fgrid">
                    <Field
                      id="o-name"
                      label="Business name"
                      err={errs.name}
                      full
                    >
                      <input
                        id="o-name"
                        type="text"
                        autoComplete="organization"
                        placeholder="e.g. Soba Cafe"
                        value={f.name}
                        onChange={(e) => up('name', e.target.value)}
                      />
                    </Field>
                    <Field
                      id="o-type"
                      label="Type of business"
                      err={errs.type}
                      hint="Loads the right screens and printers."
                    >
                      <select
                        id="o-type"
                        value={f.type}
                        onChange={(e) => up('type', e.target.value)}
                      >
                        <option value="">Choose one</option>
                        {BUSINESS_TYPES.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </Field>
                    {f.type === 'Other' && (
                      <Field
                        id="o-type-other"
                        label="What kind of business?"
                        err={errs.typeOther}
                      >
                        <input
                          id="o-type-other"
                          type="text"
                          maxLength={80}
                          placeholder="e.g. Car wash, School, Butchery"
                          value={f.typeOther || ''}
                          onChange={(e) => up('typeOther', e.target.value)}
                        />
                      </Field>
                    )}
                    <Field id="o-size" label="Team size">
                      <select
                        id="o-size"
                        value={f.size}
                        onChange={(e) => up('size', e.target.value)}
                      >
                        <option value="Small">1–5 staff</option>
                        <option value="Medium">6–20 staff</option>
                        <option value="Large">21–100 staff</option>
                        <option value="Enterprise">100+ staff</option>
                      </select>
                    </Field>
                    <Field
                      id="o-street"
                      label={
                        <>
                          Street or building{' '}
                          <span className="hint">(optional)</span>
                        </>
                      }
                    >
                      <input
                        id="o-street"
                        type="text"
                        autoComplete="address-line1"
                        placeholder="e.g. Woodvale Grove"
                        value={f.street}
                        onChange={(e) => up('street', e.target.value)}
                      />
                    </Field>
                    <Field id="o-city" label="Town" err={errs.city}>
                      <input
                        id="o-city"
                        type="text"
                        autoComplete="address-level2"
                        value={f.city}
                        onChange={(e) => up('city', e.target.value)}
                      />
                    </Field>
                    <Field
                      id="o-notes"
                      label={
                        <>
                          Anything we should know?{' '}
                          <span className="hint">(optional)</span>
                        </>
                      }
                      full
                    >
                      <textarea
                        id="o-notes"
                        placeholder="e.g. Moving from a paper order book. Two kitchen printers."
                        value={f.notes}
                        onChange={(e) => up('notes', e.target.value)}
                      />
                    </Field>
                  </div>
                </section>
              )}

              {step === 2 && (
                <section>
                  <h2>Tax and eTIMS.</h2>
                  <div className="fgrid">
                    <div className="field full">
                      <span className="toggle">
                        <input
                          type="checkbox"
                          id="o-vat"
                          checked={f.vat}
                          onChange={(e) => up('vat', e.target.checked)}
                        />
                        <label htmlFor="o-vat">
                          We&apos;re VAT-registered with KRA
                        </label>
                      </span>
                    </div>
                    {f.vat ? (
                      <>
                        <Field id="o-vat-mode" label="Shelf prices">
                          <select
                            id="o-vat-mode"
                            value={f.vatMode}
                            onChange={(e) => up('vatMode', e.target.value)}
                          >
                            <option value="INCLUSIVE">Include VAT</option>
                            <option value="EXCLUSIVE">Exclude VAT</option>
                          </select>
                        </Field>
                        <Field
                          id="o-rate"
                          label="Standard VAT rate %"
                          err={errs.rate}
                        >
                          <input
                            id="o-rate"
                            type="number"
                            min={0}
                            max={30}
                            step={0.5}
                            value={f.rate}
                            onChange={(e) => up('rate', e.target.value)}
                          />
                        </Field>
                        <Field
                          id="o-pin"
                          label={
                            <>
                              KRA PIN{' '}
                              <span className="hint">(optional now)</span>
                            </>
                          }
                          err={errs.pin}
                        >
                          <input
                            id="o-pin"
                            type="text"
                            maxLength={11}
                            style={{ textTransform: 'uppercase' }}
                            placeholder="P051234567X"
                            value={f.pin}
                            onChange={(e) => up('pin', e.target.value)}
                          />
                        </Field>
                        <div className="field">
                          <span
                            className="lbl"
                            style={{ fontSize: '.86rem', fontWeight: 600 }}
                          >
                            eTIMS
                          </span>
                          <span className="toggle">
                            <input
                              type="checkbox"
                              id="o-etims"
                              checked={f.etims}
                              onChange={(e) => up('etims', e.target.checked)}
                            />
                            <label htmlFor="o-etims">
                              Sign every receipt with eTIMS
                            </label>
                          </span>
                        </div>
                        {f.etims && f.duka && (
                          <p className="callout field full">
                            {f.dukaPlan === 'starter' ? (
                              <>
                                <b>eTIMS on Duka Starter</b> adds KES 500 per
                                branch a month.
                              </>
                            ) : (
                              <>
                                <b>eTIMS is included</b> in your Duka plan. We
                                activate it with your KRA details during setup.
                              </>
                            )}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="callout field full">
                        No problem. Receipts print without VAT lines, and you
                        can turn VAT on later in settings.
                      </p>
                    )}
                  </div>
                </section>
              )}

              {step === 3 && (
                <section>
                  <h2>Who&apos;s the account owner?</h2>
                  <div className="fgrid">
                    <Field id="o-owner" label="Full name" err={errs.owner}>
                      <input
                        id="o-owner"
                        type="text"
                        autoComplete="name"
                        value={f.owner}
                        onChange={(e) => up('owner', e.target.value)}
                      />
                    </Field>
                    <Field id="o-role" label="Your role">
                      <select
                        id="o-role"
                        value={f.role}
                        onChange={(e) => up('role', e.target.value)}
                      >
                        <option>Owner</option>
                        <option>Manager</option>
                        <option>Accountant</option>
                      </select>
                    </Field>
                    <Field
                      id="o-email"
                      label="Email"
                      err={errs.email}
                      hint="Your sign-in link and company code go here."
                    >
                      <input
                        id="o-email"
                        type="email"
                        autoComplete="email"
                        value={f.email}
                        onChange={(e) => up('email', e.target.value)}
                      />
                    </Field>
                    <Field
                      id="o-phone"
                      label="Phone"
                      err={errs.phone}
                      hint="We'll call to confirm your setup."
                    >
                      <input
                        id="o-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="0712 345 678"
                        value={f.phone}
                        onChange={(e) => up('phone', e.target.value)}
                      />
                    </Field>
                    <Field
                      id="o-heard"
                      label={
                        <>
                          How did you hear about us?{' '}
                          <span className="hint">(optional)</span>
                        </>
                      }
                      full
                    >
                      <select
                        id="o-heard"
                        value={f.heard}
                        onChange={(e) => up('heard', e.target.value)}
                      >
                        <option value="">Choose one</option>
                        <option>A friend or another business</option>
                        <option>Social media</option>
                        <option>Google</option>
                        <option>Sales visit</option>
                        <option>Event</option>
                      </select>
                    </Field>
                  </div>
                </section>
              )}

              {step === 4 && (
                <section>
                  <h2>Check and create your account.</h2>
                  <div className="review">
                    {rv('Plan', 0, [
                      ['Products', productList],
                      ...(f.duka
                        ? ([
                            [
                              'Duka',
                              `${f.host === 'cl' ? 'Cloud' : 'On-premise'} · ${
                                f.br
                              } branch${+f.br > 1 ? 'es' : ''}`,
                            ],
                          ] as [string, string][])
                        : []),
                      [
                        'Billing',
                        `${f.cycle} · KES ${fmt(est.period)} after trial`,
                      ],
                      ['Setup', SETUP[f.setup].n],
                    ])}
                    {rv('Business', 1, [
                      ['Name', f.name],
                      ['Type', businessType],
                      [
                        'Location',
                        [f.street, f.city].filter(Boolean).join(', '),
                      ],
                    ])}
                    {rv(
                      'Tax',
                      2,
                      f.vat
                        ? [
                            [
                              'VAT',
                              `${f.rate}% · prices ${
                                f.vatMode === 'INCLUSIVE'
                                  ? 'include'
                                  : 'exclude'
                              } VAT`,
                            ],
                            ['KRA PIN', f.pin.toUpperCase() || 'Add later'],
                            ['eTIMS', f.etims ? 'On' : 'Off'],
                          ]
                        : [['VAT', 'Not registered']],
                    )}
                    {rv('Owner', 3, [
                      ['Name', `${f.owner} · ${f.role}`],
                      ['Email', f.email],
                      ['Phone', prettyPhone(normPhone(f.phone))],
                    ])}
                  </div>
                  <div
                    className={`field${errs.terms ? ' bad' : ''}`}
                    style={{ marginTop: 16 }}
                  >
                    <span className="toggle">
                      <input
                        type="checkbox"
                        id="o-terms"
                        checked={f.terms}
                        onChange={(e) => up('terms', e.target.checked)}
                      />
                      <label htmlFor="o-terms">
                        I agree to the{' '}
                        <Link to="/terms" target="_blank">
                          Terms
                        </Link>{' '}
                        and the{' '}
                        <Link to="/privacy" target="_blank">
                          Privacy and Data Protection Policy
                        </Link>
                      </label>
                    </span>
                    {errs.terms && <span className="err">{errs.terms}</span>}
                  </div>
                  {apiErr && (
                    <div
                      className="callout bad"
                      role="alert"
                      style={{ marginTop: 16 }}
                    >
                      <b>We couldn&apos;t create your account.</b> {apiErr} Try
                      again, or send your details on WhatsApp and we&apos;ll set
                      it up for you.{' '}
                      <a
                        href={waFallback}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkbtn"
                      >
                        Send on WhatsApp
                      </a>
                    </div>
                  )}
                </section>
              )}

              {step === 5 && done && (
                <section className="done-box">
                  <div className="tick" aria-hidden="true">
                    ✓
                  </div>
                  <h2>{f.name} is in the queue.</h2>
                  <p style={{ color: 'var(--ink-2)' }}>
                    We&apos;ll email <b>{f.email}</b> with your company code and
                    sign-in link once the account is active, usually within one
                    working day.
                  </p>
                  {done.ref && (
                    <span className="ref">Reference {done.ref}</span>
                  )}
                  <ol className="tl">
                    <li className="done">
                      <i>✓</i>
                      <div>
                        <b>Request sent</b>
                        <span>{done.at}</span>
                      </div>
                    </li>
                    <li className="now">
                      <i />
                      <div>
                        <b>We review and activate</b>
                        <span>
                          Your account is awaiting activation. We set up your
                          workspace with defaults for your business type.
                        </span>
                      </div>
                    </li>
                    <li>
                      <i />
                      <div>
                        <b>Company code emailed</b>
                        <span>
                          Sign in on the web or in Base One App and set your
                          password.
                        </span>
                      </div>
                    </li>
                    <li>
                      <i />
                      <div>
                        <b>Trial ends</b>
                        <span>{addDays(30)}. First invoice via eTIMS.</span>
                      </div>
                    </li>
                  </ol>
                  <div style={{ display: 'grid', gap: 10 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 12,
                        alignItems: 'baseline',
                      }}
                    >
                      <h3>Get ready for day one</h3>
                      <span className="mini">
                        {ckDone} of {CHECKLIST.length} ready
                      </span>
                    </div>
                    <div className="bar">
                      <i
                        style={{
                          width: `${(ckDone / CHECKLIST.length) * 100}%`,
                        }}
                      />
                    </div>
                    <ul className="check">
                      {CHECKLIST.map(([k, t, s]) => (
                        <li key={k}>
                          <label className={checks[k] ? 'on' : undefined}>
                            <input
                              type="checkbox"
                              checked={!!checks[k]}
                              onChange={(e) => toggleCheck(k, e.target.checked)}
                            />
                            <div>
                              <b>{t}</b>
                              <span>{s}</span>
                            </div>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="cta-row">
                    <Link className="btn btn-ghost" to="/">
                      Back to home
                    </Link>
                    <a
                      className="btn btn-ghost"
                      href={waLink(
                        `Hi Base, I just signed up. Reference ${done.ref}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message us on WhatsApp
                    </a>
                  </div>
                </section>
              )}

              {step < 5 && (
                <div className="f-actions">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ visibility: step === 0 ? 'hidden' : 'visible' }}
                    onClick={() => go(step - 1)}
                  >
                    Back
                  </button>
                  <button type="submit" className="btn btn-go" disabled={busy}>
                    {step === 4
                      ? busy
                        ? 'Creating your account…'
                        : 'Create my account'
                      : 'Continue'}
                  </button>
                  {errSum > 0 && (
                    <p className="err-sum" aria-live="polite">
                      {errSum === 1
                        ? 'Fix the highlighted field to continue.'
                        : `Fix the ${errSum} highlighted fields to continue.`}
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>

          <aside className="side">
            <div className="sum" aria-live="polite">
              <span className="eyebrow">Your plan</span>
              {est.lines.length ? (
                est.lines.map(([l, v]) => (
                  <div className="line" key={l}>
                    <span>{l}</span>
                    <span>{v ? fmt(v) : 'Free'}</span>
                  </div>
                ))
              ) : (
                <p className="sub">No products picked yet.</p>
              )}
              <div style={{ paddingTop: 4 }}>
                <div className="big">KES 0</div>
                <div className="sub">
                  for 30 days, then KES {fmt(est.period)}{' '}
                  {f.cycle === 'Yearly' ? 'a year' : 'a month'} + VAT
                </div>
              </div>
              <div className="line">
                <span>Setup</span>
                <span>
                  {est.setup === 0
                    ? 'Self-setup'
                    : est.setupFree
                    ? 'Free with yearly'
                    : fmt(est.setup)}
                </span>
              </div>
              <div className="line" style={{ border: 0 }}>
                <span>Trial ends</span>
                <span>{addDays(30)}</span>
              </div>
              {est.note && <p className="sub">{est.note}</p>}
            </div>
            <div className="next">
              <h3>What happens next</h3>
              <ol className="tl">
                <li>
                  <i />
                  <div>
                    <b>Today</b>
                    <span>You send this form.</span>
                  </div>
                </li>
                <li>
                  <i />
                  <div>
                    <b>Within 1 working day</b>
                    <span>We activate and email your company code.</span>
                  </div>
                </li>
                <li>
                  <i />
                  <div>
                    <b>Day 30</b>
                    <span>
                      First invoice, via eTIMS. Payable by bank transfer.
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default GetStarted;
