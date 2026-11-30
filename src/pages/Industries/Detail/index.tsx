import { Link, useParams } from '@umijs/max';
import React from 'react';

import { Screen } from '@/components/ProductPage';
import SEO from '@/components/SEO';
import { INDUSTRIES, industryBySlug } from '@/constants/industries';
import { displayName, productByKey } from '@/constants/site';
import NotFound from '@/pages/404';

const IndustryPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const ind = industryBySlug(slug);
  if (!ind) return <NotFound />;
  const others = INDUSTRIES.filter((i) => i.slug !== slug);
  const signup = `/get-started?product=duka&type=${encodeURIComponent(
    ind.type,
  )}`;

  return (
    <>
      <SEO
        title={ind.seo.title}
        description={ind.seo.description}
        canonical={`/industries/${ind.slug}`}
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
              <Link to="/industries">Industries</Link>
              <span>/</span>
              <span>{ind.name}</span>
            </nav>
            <span className="eyebrow">Base for {ind.name.toLowerCase()}</span>
            <h1>
              {ind.h1[0]}
              <em>{ind.h1[1]}</em>
            </h1>
            <p className="lede">{ind.lede}</p>
            <div className="cta-row">
              <Link className="btn btn-go" to={signup}>
                Start free for 30 days
              </Link>
              <Link className="btn btn-ghost" to="/pricing">
                See pricing
              </Link>
            </div>
            <ul className="ticks">
              <li>{ind.short}</li>
            </ul>
          </div>
          <Screen screen={ind.screen} />
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Sound familiar?</span>
            <h2>What slows {ind.name.toLowerCase()} down.</h2>
          </div>
          <div className="three">
            {ind.pains.map(([t, d]) => (
              <div className="card" key={t}>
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
            <span className="eyebrow">A day on Base</span>
            <h2>How it runs, hour by hour.</h2>
          </div>
          <ol className="day">
            {ind.day.map(([t, b, s]) => (
              <li key={t + b}>
                <span className="t">{t}</span>
                <b>{b}</b>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Built in</span>
            <h2>What you get for {ind.name.toLowerCase()}.</h2>
          </div>
          <div className="fgrid3">
            {ind.features.map(([t, d], i) => (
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
            <span className="eyebrow">Products you&apos;ll use</span>
            <h2>Your Base setup.</h2>
          </div>
          <div className="related">
            {ind.products.map((k) => {
              const p = productByKey(k);
              return (
                <Link key={k} to={p.path}>
                  <span>{p.tag}</span>
                  <b>{displayName(p)}</b>
                  <span>{p.short}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Questions</span>
            <h2>Base for {ind.name.toLowerCase()}.</h2>
          </div>
          <div className="faq">
            {ind.faq.map(([q, a], i) => (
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
            <span className="eyebrow">Other industries</span>
            <h2>Also running on Base.</h2>
          </div>
          <div className="related">
            {others.map((o) => (
              <Link key={o.slug} to={`/industries/${o.slug}`}>
                <span>{o.short}</span>
                <b>{o.name}</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default IndustryPage;
