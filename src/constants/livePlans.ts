/**
 * Live plans from the tenant portal (admin API: GET /api/subscriptions).
 *
 * The portal is the source of truth for products and prices. On load the
 * website fetches the active plans and overwrites the built-in prices in
 * `site.ts`; if the API can't be reached, the built-in Kenya price list
 * stays in use.
 *
 * Plan names in the portal look like "Duka Business (Cloud)",
 * "Duka Starter (On-Premise)", "Pesa Starter", "Bandu Pro 100".
 */
import { useEffect, useState } from 'react';

import { BANDU, CARDS, DALA, DUKA, DukaKey, SIGNUP_API, SIMPLE } from './site';

export interface LivePlan {
  _id: string;
  name: string;
  module?: string;
  solution_type?: string;
  tier?: string;
  charging_model?: string;
  pricing?: { monthly?: number; yearly?: number };
  unit_pricing?: { monthly?: number; yearly?: number };
  is_active?: boolean;
}

/** Plan id and name per website key, e.g. "duka:business:cl", "bandu:pro100". */
export const PLAN_REFS: Record<string, { id: string; name: string }> = {};

/**
 * Monthly price. Per-branch plans (Duka) keep it in `unit_pricing`;
 * flat-rate plans (Pesa, Bandu, Mteja, Dala) keep it in `pricing`.
 */
const monthly = (p: LivePlan) => {
  const v =
    p.charging_model === 'flat_rate'
      ? p.pricing?.monthly
      : p.unit_pricing?.monthly || p.pricing?.monthly;
  return typeof v === 'number' ? v : 0;
};

/** Maps a portal plan to the website key it prices, or null. */
export const keyFor = (p: LivePlan): string | null => {
  const mod = (p.module || p.solution_type || '').toLowerCase();
  const name = (p.name || '').toLowerCase();
  const tier = (p.tier || '').toLowerCase();
  if (mod === 'duka' || /retail pos|hospitality pos/.test(mod)) {
    if (!['starter', 'business', 'pro'].includes(tier)) return null;
    const host = /on.?prem/.test(name)
      ? 'op'
      : /cloud/.test(name)
      ? 'cl'
      : null;
    return host ? `duka:${tier}:${host}` : null;
  }
  if (mod === 'bandu' || mod === 'payroll') {
    const band = name.match(/pro\s*(\d{2,3})/);
    if (band) return `bandu:pro${band[1]}`;
    return tier ? `bandu:${tier}` : null;
  }
  if (mod === 'pesa' || mod === 'accounts') return tier ? `pesa:${tier}` : null;
  if (mod === 'mteja' || mod === 'crm') return tier ? `mteja:${tier}` : null;
  if (mod === 'dala' || mod === 'property') {
    // "Dala Early Access" is a promo plan on the Starter tier; the real
    // Starter plan is the one the website prices and signs up to.
    if (/early access/.test(name)) return null;
    return tier ? `dala:${tier}` : null;
  }
  return null;
};

/** Writes live prices into the built-in tables. Returns how many were applied. */
export function applyLivePlans(plans: LivePlan[]) {
  let applied = 0;
  plans
    .filter((p) => p && p.is_active !== false)
    .forEach((p) => {
      const key = keyFor(p);
      if (!key) return;
      const price = monthly(p);
      const [mod, tier, host] = key.split(':');
      PLAN_REFS[key] = { id: p._id, name: p.name };
      if (mod === 'duka' && DUKA[tier as DukaKey]) {
        DUKA[tier as DukaKey][host as 'cl' | 'op'] = price;
        applied++;
      } else if (mod === 'pesa' || mod === 'mteja') {
        if (tier in SIMPLE[mod]) {
          SIMPLE[mod][tier] = price;
          const card = CARDS[mod].plans?.find((c) => c.k === tier);
          if (card && !card.q) card.p = price;
          applied++;
        }
      } else if (mod === 'bandu' || mod === 'dala') {
        const b = (mod === 'bandu' ? BANDU : DALA).find((x) => x.k === tier);
        if (b) {
          b.p = price;
          const card = CARDS[mod].plans?.find((c) => c.k === tier);
          if (card && !card.q) card.p = price;
          applied++;
        }
      }
    });
  return applied;
}

/** Portal plan for a product the visitor picked, if the portal has one. */
export const planRef = (product: string, plan: string, host?: 'cl' | 'op') =>
  PLAN_REFS[
    product === 'duka' ? `duka:${plan}:${host || 'cl'}` : `${product}:${plan}`
  ];

type Status = 'loading' | 'live' | 'fallback';
let state: Status = 'loading';
let request: Promise<void> | null = null;
const listeners = new Set<(s: Status) => void>();

function load() {
  if (!request) {
    request = fetch(`${SIGNUP_API}/api/subscriptions?is_active=true`)
      .then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(String(r.status))),
      )
      .then((body) => {
        const list: LivePlan[] = Array.isArray(body?.data) ? body.data : [];
        state = applyLivePlans(list) > 0 ? 'live' : 'fallback';
      })
      .catch(() => {
        state = 'fallback';
      })
      .finally(() => listeners.forEach((fn) => fn(state)));
  }
  return request;
}

/**
 * Loads portal plans once per page load and re-renders the caller when
 * prices arrive. Returns 'live' when portal prices are in use.
 */
export function useLivePlans(): Status {
  const [s, setS] = useState<Status>(state);
  useEffect(() => {
    listeners.add(setS);
    load();
    if (state !== 'loading') setS(state);
    return () => {
      listeners.delete(setS);
    };
  }, []);
  return s;
}
