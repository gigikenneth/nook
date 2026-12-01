// 1 to 30 December (visitor's local date), or ?christmas in the URL to preview
// in other months. Plain JS so avatar.js (and its node self-check) can use it.
export function isChristmas(d = new Date()) {
  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('christmas')) return true;
  return d.getMonth() === 11 && d.getDate() <= 30;
}
