import { Link, useLocation } from '@umijs/max';
import React, { useEffect, useRef, useState } from 'react';

import { ChristmasHat } from '@/components/seasonal';
import { INDUSTRIES } from '@/constants/industries';
import { displayName, LOGIN_URL, PRODUCTS } from '@/constants/site';

const Navbar: React.FC = () => {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<'' | 'products' | 'industries'>('');
  const ddRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation
  useEffect(() => {
    setOpen(false);
    setDd('');
  }, [pathname, hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setDd('');
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDd('');
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  const on = (p: string) => (pathname === p ? 'on' : undefined);
  const isProduct = PRODUCTS.some((p) => p.path === pathname);
  const isIndustry = pathname.startsWith('/industries');
  const active = { background: 'var(--sunk)', color: 'var(--ink)' };
  const toggle = (k: 'products' | 'industries') => setDd(dd === k ? '' : k);

  return (
    <header className="topbar">
      <nav className="wrap nav" aria-label="Main">
        <Link className="logo" to="/" aria-label="Base home">
          <ChristmasHat size={16}>
            <img src="/base-logo.png" alt="base" width={75} height={30} />
          </ChristmasHat>
        </Link>
        <div className="nav-links" ref={ddRef}>
          <div className={`dd${dd === 'products' ? ' open' : ''}`}>
            <button
              type="button"
              aria-expanded={dd === 'products'}
              aria-haspopup="true"
              onClick={() => toggle('products')}
              style={isProduct ? active : undefined}
            >
              Products ▾
            </button>
            {dd === 'products' && (
              <div className="dd-menu" role="menu">
                {PRODUCTS.map((p) => (
                  <Link key={p.key} to={p.path} role="menuitem">
                    <b>{displayName(p)}</b>
                    <span>{p.tag}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className={`dd${dd === 'industries' ? ' open' : ''}`}>
            <button
              type="button"
              aria-expanded={dd === 'industries'}
              aria-haspopup="true"
              onClick={() => toggle('industries')}
              style={isIndustry ? active : undefined}
            >
              Industries ▾
            </button>
            {dd === 'industries' && (
              <div className="dd-menu" role="menu">
                {INDUSTRIES.map((i) => (
                  <Link
                    key={i.slug}
                    to={`/industries/${i.slug}`}
                    role="menuitem"
                  >
                    <b>{i.name}</b>
                    <span>{i.short}</span>
                  </Link>
                ))}
                <Link to="/industries" role="menuitem">
                  <b>All industries</b>
                  <span>Including property on Base Dala</span>
                </Link>
              </div>
            )}
          </div>
          <Link to="/etims" className={on('/etims')}>
            eTIMS
          </Link>
          <Link to="/pricing" className={on('/pricing')}>
            Pricing
          </Link>
          <Link to="/paye-calculator" className={on('/paye-calculator')}>
            PAYE calculator
          </Link>
          <Link to="/collabs" className={on('/collabs')}>
            Collabs
          </Link>
          <Link to="/contact" className={on('/contact')}>
            Contact
          </Link>
        </div>
        <div className="nav-right">
          <a className="btn btn-ghost login" href={LOGIN_URL}>
            Login
          </a>
          <Link className="btn btn-go" to="/get-started">
            Start free
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      {open && (
        <div className="mnav" id="mnav">
          <div className="wrap">
            <span className="sub">Products</span>
            {PRODUCTS.map((p) => (
              <Link key={p.key} to={p.path}>
                {displayName(p)}
              </Link>
            ))}
            <span className="sub">Industries</span>
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} to={`/industries/${i.slug}`}>
                {i.name}
              </Link>
            ))}
            <span className="sub">Explore</span>
            <Link to="/etims">eTIMS &amp; compliance</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/paye-calculator">PAYE calculator</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/collabs">Collabs partner programme</Link>
            <Link className="btn btn-go" to="/get-started">
              Start your free month
            </Link>
            <a
              className="btn btn-ghost"
              href={LOGIN_URL}
              style={{ marginTop: 10 }}
            >
              Login
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
