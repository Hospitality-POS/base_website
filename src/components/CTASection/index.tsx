import { Link } from '@umijs/max';
import React, { useState } from 'react';

import CopyButton from '@/components/CopyButton';
import { CONTACT, waLink } from '@/constants/site';

interface Props {
  title?: string;
  text?: string;
  cta?: string;
  ctaTo?: string;
}

/** Closing band shown at the end of pages: sign-up CTA plus a WhatsApp form. */
const CTASection: React.FC<Props> = ({
  title = 'Open your first till today.',
  text = 'Sign up in about five minutes. We activate your account within one working day.',
  cta = 'Start your free month',
  ctaTo = '/get-started',
}) => {
  const [name, setName] = useState('');
  const [biz, setBiz] = useState('');
  const [msg, setMsg] = useState('');
  const [note, setNote] = useState('');

  const message =
    `Hi Base, I'm ${name.trim() || 'interested in Base'}${
      biz.trim() ? ` from ${biz.trim()}` : ''
    }.` + (msg.trim() ? `\n${msg.trim()}` : '');

  return (
    <section className="section" id="contact-band">
      <div className="wrap">
        <div className="closing">
          <div style={{ display: 'grid', gap: 14 }}>
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="cta-row" style={{ marginTop: 10 }}>
              <Link className="btn btn-go" to={ctaTo}>
                {cta}
              </Link>
            </div>
          </div>
          <form
            className="wa-form"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Message us on WhatsApp"
          >
            <b style={{ fontFamily: 'var(--f-display)', fontSize: '1.15rem' }}>
              Rather talk first?
            </b>
            <input
              id="ct-name"
              type="text"
              placeholder="Your name"
              aria-label="Your name"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNote('');
              }}
            />
            <input
              id="ct-biz"
              type="text"
              placeholder="Business name (optional)"
              aria-label="Business name"
              autoComplete="organization"
              value={biz}
              onChange={(e) => setBiz(e.target.value)}
            />
            <textarea
              id="ct-msg"
              placeholder="What do you sell, and how many branches?"
              aria-label="Message"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
            />
            <a
              className="btn btn-go"
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!name.trim()) {
                  e.preventDefault();
                  setNote('Add your name first.');
                  document.getElementById('ct-name')?.focus();
                  return;
                }
                setNote(
                  'WhatsApp opens in a new tab with your message ready to send.',
                );
              }}
            >
              Send on WhatsApp
            </a>
            <p className="ok-msg" aria-live="polite">
              {note}
            </p>
            <div className="reach">
              <div>
                <span>WhatsApp / call</span>
                <b className="sel">{CONTACT.phoneDisplay}</b>
                <CopyButton value={CONTACT.phoneDisplay.replace(/\s/g, '')} />
              </div>
              <div>
                <span>Email</span>
                <b className="sel">{CONTACT.email}</b>
                <CopyButton value={CONTACT.email} />
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
