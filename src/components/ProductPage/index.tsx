import { Link } from '@umijs/max';
import React from 'react';

import SEO from '@/components/SEO';
import { useLivePlans } from '@/constants/livePlans';
import {
  BANDU,
  DALA,
  displayName,
  DUKA,
  DukaKey,
  fmt,
  Product,
  productByKey,
  PRODUCTS,
  SIMPLE,
} from '@/constants/site';

/** Current monthly price for a plan named on a product page, from live or built-in prices. */
const livePrice = (k: string, planName: string): string | null => {
  const tier = planName.toLowerCase();
  if (k === 'duka' && tier in DUKA) return fmt(DUKA[tier as DukaKey].op);
  if ((k === 'pesa' || k === 'mteja') && tier in SIMPLE[k])
    return fmt(SIMPLE[k][tier]);
  if (k === 'bandu') {
    const b = BANDU.find((x) => x.n.toLowerCase() === tier);
    if (b) return fmt(b.p);
  }
  if (k === 'dala') {
    const d = DALA.find((x) => x.n.toLowerCase() === tier);
    if (d) return fmt(d.p);
  }
  return null;
};

/** Mock product screen built from the product's sample data. */
export const Screen: React.FC<{ screen: Product['screen'] }> = ({ screen }) => {
  return (
    <div className="screen" aria-label={`Example ${screen.title} screen`}>
      <div className="screen-bar">
        <i />
        <i />
        <i />
        <span>{screen.title}</span>
      </div>
      <div className="screen-body">
        <div className="kpis">
          {screen.kpis.map(([l, v, d]) => (
            <div className="kpi" key={l}>
              <span>{l}</span>
              <b>{v}</b>
              {d && <em>{d}</em>}
            </div>
          ))}
        </div>
        <div className="rows">
          {screen.rows.map(([l, v, s]) => (
            <div key={l}>
              <span>{l}</span>
              <span>
                {s ? (
                  <span className={`state${s === 'warn' ? ' warn' : ''}`}>
                    {v}
                  </span>
                ) : (
                  v
                )}
              </span>
            </div>
          ))}
        </div>
        <p className="mini">Example data</p>
      </div>
    </div>
  );
};

const ProductPage: React.FC<{ k: string }> = ({ k }) => {
  useLivePlans();
  const p = productByKey(k);
  const name = displayName(p);
  const others = PRODUCTS.filter((x) => x.key !== k).slice(0, 8);
  const signup = ['duka', 'pesa', 'bandu', 'mteja'].includes(k)
    ? `/get-started?product=${k}`
    : k === 'biashara'
    ? '/get-started?product=duka&plan=pro'
    : '/contact';

  return (
    <>
      <SEO
        title={p.seo.title}
        description={p.seo.description}
        keywords={p.seo.keywords}
        canonical={p.path}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Android, Web, Windows',
          description: p.seo.description,
          publisher: { '@type': 'Organization', name: 'BasepointCloud' },
        }}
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
              <span>{p.standalone ? p.name : p.name}</span>
            </nav>
            <span className="eyebrow">
              {name} · {p.tag}
            </span>
            <h1>
              {p.h1[0]}
              <em>{p.h1[1]}</em>
            </h1>
            <p className="lede">{p.lede}</p>
            <div className="cta-row">
              <Link className="btn btn-go" to={signup}>
                {signup === '/contact'
                  ? `Talk to us about ${p.name}`
                  : `Try ${p.name} free for 30 days`}
              </Link>
              {p.pricingTab ? (
                <Link
                  className="btn btn-ghost"
                  to={`/pricing?product=${p.pricingTab}`}
                >
                  See pricing
                </Link>
              ) : (
                <Link className="btn btn-ghost" to="/contact">
                  Contact sales
                </Link>
              )}
            </div>
            <ul className="ticks">
              <li>{p.from}</li>
              <li>Part of Base</li>
              <li>Local support</li>
            </ul>
          </div>
          <Screen screen={p.screen} />
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="ps">
            <div className="prob">
              <span className="eyebrow">The problem</span>
              <h2>{p.problem.title}</h2>
              <p>{p.problem.text}</p>
            </div>
            <div className="sol">
              <span className="eyebrow">How {name} solves it</span>
              <h2>{p.solution.title}</h2>
              <ul className="checks">
                {p.solution.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What you get</span>
            <h2>Everything {name} does.</h2>
          </div>
          <div className="fgrid3">
            {p.features.map(([t, d], i) => (
              <div key={t}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who it&apos;s for</span>
            <h2>Made for businesses like yours.</h2>
          </div>
          <div className="who">
            {p.who.map(([t, d]) => (
              <div className="card" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {p.prices && (
        <section className="section tight">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">
                Pricing · KES per month, excl. VAT
              </span>
              <h2>Start free for 30 days.</h2>
            </div>
            <div className="price-strip">
              {p.prices.map((x) => (
                <div key={x.n}>
                  <span>{x.n}</span>
                  <b>
                    {(() => {
                      const v =
                        /^\d/.test(x.p) && x.p !== '30 days'
                          ? livePrice(k, x.n) ?? x.p
                          : null;
                      return v !== null ? `KES ${v}` : x.p;
                    })()}
                  </b>
                  <span>{x.note}</span>
                </div>
              ))}
            </div>
            <div className="cta-row" style={{ marginTop: 16 }}>
              <Link
                className="btn btn-ghost"
                to={`/pricing?product=${p.pricingTab}`}
              >
                Compare all plans
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section tight">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Questions</span>
            <h2>About {name}.</h2>
          </div>
          <div className="faq">
            {p.faq.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Part of the Base ecosystem</span>
            <h2>Works with the rest of Base.</h2>
          </div>
          <div className="related">
            {others.map((o) => (
              <Link key={o.key} to={o.path}>
                <span>{o.tag}</span>
                <b>{displayName(o)}</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductPage;
