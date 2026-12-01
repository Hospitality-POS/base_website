import { Link } from '@umijs/max';
import React from 'react';

import SEO from '@/components/SEO';
import { CONTACT } from '@/constants/site';

const UPDATED = '1 December 2026';

const CollabsTermsPage: React.FC = () => (
  <>
    <SEO
      title="Collabs Terms | Base partner programme"
      description="Terms for Base Collabs partners: who can join, how referrals and commission work, payouts, conduct, client data and ending the partnership."
      canonical="/collabs-terms"
    />
    <div className="wrap legal">
      <span className="eyebrow">Legal</span>
      <h1
        style={{
          fontSize: 'clamp(2rem, 4.4vw, 3rem)',
          lineHeight: 1.05,
          margin: '10px 0 8px',
        }}
      >
        Collabs Terms
      </h1>
      <p className="mini">Last updated {UPDATED}</p>

      <p>
        These terms apply to the Base Collabs partner programme run by{' '}
        {CONTACT.company} (&quot;Base&quot;, &quot;we&quot;, &quot;us&quot;).
        They apply alongside our <Link to="/terms">Terms of Service</Link> and{' '}
        <Link to="/privacy">Privacy Policy</Link>. By applying to or taking part
        in Collabs, you (&quot;the Collab&quot;) agree to them.
      </p>

      <h2>1. Joining</h2>
      <ul>
        <li>
          Anyone aged 18 or over, or any registered business, may apply on the
          Collabs page.
        </li>
        <li>
          We review every application and may approve or decline it at our
          discretion. You become a Collab only when we approve you and give you
          access to the Collabs portal.
        </li>
        <li>
          The details you give us must be true and kept up to date in your
          portal or by contacting us, including your payout details.
        </li>
        <li>Joining Collabs is free.</li>
      </ul>

      <h2>2. Referrals</h2>
      <ul>
        <li>
          A client is credited to you when they sign up using your referral link
          or code, or when you add them in your Collabs portal, and Base links
          the account to you.
        </li>
        <li>
          A referral link is remembered on the visitor&apos;s device for 30
          days.
        </li>
        <li>
          We do not credit you for a business that already has, or recently had,
          a Base account, or that another Collab or our own team introduced
          first.
        </li>
        <li>
          Base reviews, activates, suspends and closes every client account. You
          may add clients and update details while they await activation, but
          you cannot activate, suspend, close or delete accounts.
        </li>
        <li>
          Where it is unclear who introduced a client, our decision is final.
        </li>
      </ul>

      <h2>3. Commission</h2>
      <ul>
        <li>
          You earn commission at the rate shown in your Collabs portal on every
          invoice a client credited to you pays in full, calculated on the
          invoice amount excluding VAT.
        </li>
        <li>
          Commission is recurring: you keep earning on each paid invoice for as
          long as the client&apos;s account and your Collabs account are both
          active.
        </li>
        <li>
          Unpaid, partly paid, cancelled or written-off invoices earn nothing
          until they are paid in full. If a payment is refunded or reversed, we
          may deduct the related commission from future payouts.
        </li>
        <li>
          We set the commission rate and may change it. A change applies to
          invoices paid after we tell you about it. Commission already earned is
          not affected.
        </li>
        <li>
          Your portal shows what you have earned, what we have paid you and the
          balance we owe.
        </li>
      </ul>

      <h2>4. Payouts</h2>
      <ul>
        <li>
          We pay the balance owed to you periodically, using the payout method
          and details you gave us. Each payout is recorded in your portal.
        </li>
        <li>
          We are not responsible for delays or losses caused by wrong or
          outdated payout details you provided.
        </li>
        <li>
          You are responsible for your own taxes on commission. We may deduct
          any tax we are required by law to withhold, and may ask for your KRA
          PIN before paying you.
        </li>
      </ul>

      <h2>5. How you represent Base</h2>
      <ul>
        <li>
          Describe Base products, prices and features accurately, as shown on
          our website. Do not promise discounts, features, timelines or terms
          that Base has not offered.
        </li>
        <li>
          Do not send spam, make misleading claims, pose as a Base employee, or
          bid on Base brand names in paid search.
        </li>
        <li>
          You may use the Base name and logo only to promote Base as a Collab,
          and only in line with any brand guidance we give you.
        </li>
        <li>
          You act as an independent partner, not as an employee or agent of
          Base.
        </li>
      </ul>

      <h2 id="client-data">6. Client information</h2>
      <ul>
        <li>
          You may see limited information about the clients credited to you,
          such as business name, contact details, account status and what you
          earned from them.
        </li>
        <li>
          Use that information only to support those clients and your work as a
          Collab. Keep it confidential and handle it in line with the Kenya Data
          Protection Act, 2019 and our <Link to="/privacy">Privacy Policy</Link>
          .
        </li>
        <li>
          Only share a client&apos;s details with Base when you have their
          agreement.
        </li>
      </ul>

      <h2>7. Suspension and ending the partnership</h2>
      <ul>
        <li>You may leave Collabs at any time by telling us.</li>
        <li>
          We may suspend or end your participation at any time, including for a
          breach of these terms, misleading conduct or fraud. While suspended
          you cannot use the portal and do not earn new commission.
        </li>
        <li>
          When the partnership ends we pay commission already earned, unless it
          ended because of fraud or a serious breach, in which case we may
          withhold it.
        </li>
      </ul>

      <h2>8. Changes to these terms</h2>
      <p>
        We may update these terms. We will show the date of the latest version
        on this page and tell active Collabs about material changes. Continuing
        in the programme after a change means you accept the updated terms.
      </p>

      <h2>9. Governing law</h2>
      <p>These terms are governed by the laws of Kenya.</p>

      <h2>10. Contact</h2>
      <p>
        Questions about Collabs: WhatsApp or call{' '}
        <span className="sel">{CONTACT.phoneDisplay}</span>, or email{' '}
        <span className="sel">{CONTACT.email}</span>. {CONTACT.company},{' '}
        {CONTACT.address.join(', ')}.
      </p>

      <p className="mini" style={{ marginTop: 32 }}>
        <Link to="/collabs">Back to Collabs</Link>
      </p>
    </div>
  </>
);

export default CollabsTermsPage;
