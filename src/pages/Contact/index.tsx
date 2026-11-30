import { Link } from '@umijs/max';
import React from 'react';

import CopyButton from '@/components/CopyButton';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import { CONTACT, waLink } from '@/constants/site';

const ContactPage: React.FC = () => (
  <>
    <SEO
      title="Contact Base | WhatsApp, Phone and Email"
      description={`Talk to Base on WhatsApp or call ${CONTACT.phoneDisplay}, email ${CONTACT.email}, or visit us at CMS Africa, Chania Avenue, Kilimani, Nairobi.`}
      canonical="/contact"
    />
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">Contact</span>
        <h1>Talk to a person, not a ticket queue.</h1>
        <p className="lede">
          WhatsApp is the fastest way to reach sales and support. We reply
          during working hours, usually within the hour.
        </p>
      </div>
      <div className="contact-grid">
        <div className="card">
          <span className="eyebrow">WhatsApp or call</span>
          <b className="sel" style={{ fontSize: '1.2rem' }}>
            {CONTACT.phoneDisplay}
          </b>
          <div className="cta-row">
            <a
              className="btn btn-go"
              href={waLink('Hi Base, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open WhatsApp
            </a>
            <CopyButton value={CONTACT.phoneDisplay.replace(/\s/g, '')} />
          </div>
        </div>
        <div className="card">
          <span className="eyebrow">Email</span>
          <b className="sel" style={{ fontSize: '1.05rem' }}>
            {CONTACT.email}
          </b>
          <p>
            Partnerships and community:{' '}
            <span className="sel">{CONTACT.community}</span>
          </p>
          <CopyButton value={CONTACT.email} />
        </div>
        <div className="card">
          <span className="eyebrow">Visit</span>
          <b>
            {CONTACT.address[0]}
            <br />
            {CONTACT.address[1]}
          </b>
          <p>Mon–Fri 8am–6pm · Sat 9am–1pm</p>
        </div>
      </div>
      <p className="mini">
        Ready to start? <Link to="/get-started">Open an account</Link> and try
        any product free for 30 days.
      </p>
    </div>
    <CTASection
      title="Send us a message."
      text="Tell us what you sell and how many branches you run. Your message opens in WhatsApp, ready to send."
      cta="Or open an account"
    />
  </>
);

export default ContactPage;
