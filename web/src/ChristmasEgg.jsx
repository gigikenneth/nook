import { useState } from 'react';
import { VideoCard } from './MoonEgg.jsx';

// Easter egg: 1 to 26 December (visitor's local date) the homepage gets snow,
// fairy lights on the hero and a present on room cards. The tree next to the
// moon plays a Christmas song in the same card the moon uses.
// ?christmas in the URL forces it on, for previewing in other months.
const SONG = 'yqxIiwa_GYw'; // Sleigh Ride (Indian Christmas Remix), Vindaloo Singh

export function isChristmas(d = new Date()) {
  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('christmas')) return true;
  return d.getMonth() === 11 && d.getDate() <= 26;
}

// Deterministic spread so the snow looks the same every render.
function Flakes({ n, maxSize, dur }) {
  return Array.from({ length: n }, (_, i) => {
    const s = 2 + (i * 7) % (maxSize - 1);
    return (
      <i key={i} className="flake" style={{
        left: `${(i * 37) % 100}%`, width: s, height: s,
        animationDuration: `${dur + (i % 6) * 1.3}s`,
        animationDelay: `-${(i * 1.7) % dur}s`,
        '--drift-x': `${(i % 2 ? 1 : -1) * (10 + (i % 30))}px`,
      }} />
    );
  });
}

// A sagging wire with bulbs hung along it, in Nook's accent colours.
const BULBS = ['var(--pink)', 'var(--orange)', 'var(--purple)', 'var(--gold)', '#f6a8d6'];
const sag = (x) => 8 + 22 * Math.abs(Math.sin((x / 600) * Math.PI * 3));
const WIRE = 'M0 8' + Array.from({ length: 61 }, (_, i) => ` L${i * 10} ${sag(i * 10).toFixed(1)}`).join('');

// Everything that goes inside the hero slab: drift on top, lights, falling snow.
export function HeroDecor() {
  return (
    <>
      <svg className="xmas-drift" viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H600V10C570 22 548 8 520 14C490 21 470 6 438 13C404 21 386 9 352 15C318 21 300 7 268 12C232 18 214 6 180 14C146 22 128 9 96 15C64 21 40 8 0 16Z" />
      </svg>
      <svg className="xmas-garland" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden="true">
        <path className="wire" d={WIRE} />
        {Array.from({ length: 24 }, (_, i) => {
          const x = 12 + i * 25, y = sag(x) + 2;
          return (
            <g key={i} className="bulb" style={{ animationDelay: `${(i % 5) * 0.45}s` }}>
              <rect x={x - 2} y={y - 2} width="4" height="4" className="cap" />
              <ellipse cx={x} cy={y + 7} rx="4" ry="6" fill={BULBS[i % BULBS.length]} />
            </g>
          );
        })}
      </svg>
      <div className="xmas-snow" aria-hidden="true"><Flakes n={34} maxSize={5} dur={7} /></div>
    </>
  );
}

export function PageSnow() {
  return <div className="xmas-page-snow" aria-hidden="true"><Flakes n={40} maxSize={6} dur={16} /></div>;
}

// youtube-nocookie and only mounted after the click, like the moon.
export function ChristmasTree({ size = 40 }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="xmas-tree" style={{ width: size, height: size }} onClick={() => setOpen(true)}
        aria-label="A little Christmas music" title="Merry Christmas">
        <img src="/twemoji/1f384.svg" width={size} height={size} alt="" />
      </button>
      {open && <VideoCard videoId={SONG} title="Merry Christmas" onClose={() => setOpen(false)} />}
    </>
  );
}
