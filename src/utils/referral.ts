/**
 * Collabs referral codes: a visitor arriving with ?ref=CODE keeps that code
 * for 30 days so a later sign-up is credited to the Collab who sent them.
 */
const KEY = 'base-referral';
const TTL = 30 * 24 * 60 * 60 * 1000;
const CODE = /^COL-[A-Z0-9]{4,8}$/;

export function captureReferral(search: string) {
  try {
    const raw = new URLSearchParams(search).get('ref');
    const code = (raw || '').trim().toUpperCase();
    if (CODE.test(code))
      localStorage.setItem(KEY, JSON.stringify({ code, at: Date.now() }));
  } catch {
    /* storage unavailable */
  }
}

export function getReferral(): string | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (v?.code && CODE.test(v.code) && Date.now() - v.at < TTL) return v.code;
  } catch {
    /* ignore */
  }
  return null;
}

export function clearReferral() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
