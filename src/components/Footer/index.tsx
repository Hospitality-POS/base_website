import { Link } from '@umijs/max';
import React from 'react';

import { ChristmasHat } from '@/components/seasonal';
import {
  CONTACT,
  displayName,
  LOGIN_URL,
  PRODUCTS,
  waLink,
} from '@/constants/site';

const Footer: React.FC = () => (
  <footer className="site-foot">
    <div className="wrap">
      <div className="foot-grid">
        <div>
          <Link className="logo" to="/" aria-label="Base home">
            <ChristmasHat size={14}>
              <img
                src="/base-logo.png"
                alt="base"
                width={70}
                height={28}
                style={{ height: 28 }}
              />
            </ChristmasHat>
          </Link>
          <p style={{ maxWidth: '34ch' }}>
            Modern, unified tools for African businesses to sell more, manage
            better and scale faster.
          </p>
          <address>
            {CONTACT.address[0]}
            <br />
            {CONTACT.address[1]}
          </address>
          <div>
            <span className="sel">{CONTACT.phoneDisplay}</span>
            <br />
            <span className="sel">{CONTACT.email}</span>
          </div>
          <div className="badges">
            <span>KRA eTIMS ready</span>
            <span>ODPC registered</span>
            <span>Made in Kenya</span>
          </div>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            {PRODUCTS.map((p) => (
              <li key={p.key}>
                <Link to={p.path}>{displayName(p)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Get started</h4>
          <ul>
            <li>
              <Link to="/pricing">Pricing</Link>
            </li>
            <li>
              <Link to="/paye-calculator">PAYE calculator</Link>
            </li>
            <li>
              <Link to="/pricing#calculator">Cost estimate</Link>
            </li>
            <li>
              <Link to="/get-started">Open an account</Link>
            </li>
            <li>
              <a href={LOGIN_URL}>Customer login</a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp support
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>
              <Link to="/industries">Industries</Link>
            </li>
            <li>
              <Link to="/etims">eTIMS &amp; compliance</Link>
            </li>
            <li>
              <Link to="/contact">Contact us</Link>
            </li>
            <li>
              <Link to="/collabs">Collabs: partner programme</Link>
            </li>
            <li>
              <Link to="/base-custom">Custom solutions</Link>
            </li>
            <li>
              <span className="sel" style={{ fontSize: '.8rem' }}>
                {CONTACT.community}
              </span>
            </li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li>
              <Link to="/terms">Terms and conditions</Link>
            </li>
            <li>
              <Link to="/collabs-terms">Collabs terms</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy policy</Link>
            </li>
            <li>
              <Link to="/privacy#data-protection">Data protection</Link>
            </li>
            <li>
              <Link to="/pricing#billing">Billing and refunds</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-base">
        <span>
          © {new Date().getFullYear()} {CONTACT.company} All rights reserved.
        </span>
        <nav aria-label="Legal">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/privacy#data-protection">
            Data protection (ODPC registered)
          </Link>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
