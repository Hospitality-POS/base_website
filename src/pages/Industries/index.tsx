import { Link } from '@umijs/max';
import React from 'react';

import SEO from '@/components/SEO';
import { INDUSTRIES } from '@/constants/industries';

const IndustriesPage: React.FC = () => (
  <>
    <SEO
      title="Industries | Base for Retail, Restaurants, Hotels, Clinics and Wholesale"
      description="See how Base runs retail shops, restaurants, hotels, clinics and wholesalers in Kenya."
      canonical="/industries"
    />
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">Industries</span>
        <h1>Set up for how you trade.</h1>
        <p className="lede">
          Pick your trade. Base switches on the screens, printers and reports
          that fit it, and leaves out the rest.
        </p>
      </div>
      <div className="ind-grid">
        {INDUSTRIES.map((i) => (
          <Link key={i.slug} to={`/industries/${i.slug}`}>
            <span className="eyebrow">{i.name}</span>
            <h3>
              {i.h1[0]}
              {i.h1[1]}
            </h3>
            <p>{i.short}</p>
            <span className="go">See Base for {i.name.toLowerCase()} →</span>
          </Link>
        ))}
        <Link to="/base-dala">
          <span className="eyebrow">Property</span>
          <h3>Every unit, lease and shilling of rent.</h3>
          <p>Landlords, letting agents and developers.</p>
          <span className="go">See Base Dala →</span>
        </Link>
      </div>
    </div>
  </>
);

export default IndustriesPage;
