import { Outlet, useLocation } from '@umijs/max';
import React, { useEffect, useState } from 'react';

import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import PageLoader from '@/components/PageLoader';
import { ChristmasBanner, ChristmasStarfall } from '@/components/seasonal';
import { captureReferral } from '@/utils/referral';

import '@/styles/base.css';

// Pages that carry their own contact or sign-up form skip the closing band.
const NO_CTA = ['/get-started', '/contact', '/collabs'];

const LandingLayout: React.FC = () => {
  const { pathname, hash, search } = useLocation();
  const [initialLoading, setInitialLoading] = useState(true);

  // Collabs: remember ?ref=CODE from any page for 30 days
  useEffect(() => {
    if (search) captureReferral(search);
  }, [search]);

  // Brand spinner on first load
  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to an anchor if present, otherwise to the top, on route change.
  useEffect(() => {
    if (initialLoading) return;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView(), 0);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, initialLoading]);

  if (initialLoading) return <PageLoader />;

  return (
    <div className="bp">
      {/* Scrolls away; the header below stays stuck to the top. */}
      <ChristmasStarfall />
      <ChristmasBanner />
      <Navbar />
      <main>
        <Outlet />
        {!NO_CTA.includes(pathname) && <CTASection />}
      </main>
      <Footer />
    </div>
  );
};

export default LandingLayout;
