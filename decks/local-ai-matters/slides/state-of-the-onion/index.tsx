// State of the Onion 2026 (Tor Project), recorded segment: three slides.
// Visual system follows the Sovereign / Bitmela decks (Cake media kit v1.2: Icing / Fondant, Wix Madefor Text +
// IBM Plex Mono) with Tor purple standing in for the conference nod: an onion-ring band, purple highlights.
// Local only: not committed.
import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import { useIsActivePage, useSlidePageNumber } from '@open-slide/core';

import cakeLogo from './assets/brand/cake-horizontal-fondant.svg';
import torToggle from './assets/tor-toggle.png';
import torNodes from './assets/tor-nodes.png';
import cakeMark from './assets/brand/cake-mark-fondant.svg';

/* ───────────────────────── Fonts ───────────────────────── */

const WIX_URL = new URL('./assets/fonts/WixMadeforText.ttf', import.meta.url).href;
const WIX_ITALIC_URL = new URL('./assets/fonts/WixMadeforText-Italic.ttf', import.meta.url).href;
const PLEX_URL = new URL('./assets/fonts/IBMPlexMono-Regular.ttf', import.meta.url).href;
const PLEX_MEDIUM_URL = new URL('./assets/fonts/IBMPlexMono-Medium.ttf', import.meta.url).href;
const FONT_STYLE_ID = 'osd-webfont-state-of-the-onion';
const FONT_CSS = `@font-face{font-family:'Wix Madefor Text';src:url('${WIX_URL}') format('truetype');font-weight:400 800;font-style:normal;font-display:block;}
@font-face{font-family:'Wix Madefor Text';src:url('${WIX_ITALIC_URL}') format('truetype');font-weight:400 800;font-style:italic;font-display:block;}
@font-face{font-family:'IBM Plex Mono';src:url('${PLEX_URL}') format('truetype');font-weight:400;font-style:normal;font-display:block;}
@font-face{font-family:'IBM Plex Mono';src:url('${PLEX_MEDIUM_URL}') format('truetype');font-weight:500;font-style:normal;font-display:block;}`;
if (typeof document !== 'undefined') {
  let style = document.getElementById(FONT_STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = FONT_STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== FONT_CSS) style.textContent = FONT_CSS;
}

/* ───────────────────────── Design tokens ───────────────────────── */

export const design: DesignSystem = {
  palette: { bg: '#EFEFF8', text: '#312938', accent: '#7D4698' },
  fonts: {
    display: "'Wix Madefor Text', system-ui, -apple-system, sans-serif",
    body: "'Wix Madefor Text', system-ui, -apple-system, sans-serif",
  },
  typeScale: { hero: 168, body: 36 },
  radius: 24,
};

const FONDANT = '#312938';
const ICING = '#EFEFF8';
const LAVENDER = '#CBCBE5';
const WHITE = '#FFFFFF';
const MUTED = '#67606E';
const RULE = 'rgba(49, 41, 56, 0.16)';
const EDGE = 'rgba(49, 41, 56, 0.30)';
const MONO = "'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, monospace";

// Tor Project purples.
const TOR = '#7D4698';
const TOR_DEEP = '#59316B';
const TOR_SOFT = '#D9B8EA'; // highlighter on Icing
const TOR_MIST = '#F3EAF8';

const PAD_X = 120;
// Top-right 420×420 is kept clear on every page for the Cap camera bubble (only the decorative band sits under it).
const CAM = 420;

const root: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
};
const GRADIENT_BG = `linear-gradient(180deg, ${ICING} 0%, ${ICING} 45%, ${LAVENDER} 100%)`;

const HEAD: CSSProperties = {
  fontFamily: 'var(--osd-font-display)',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  lineHeight: 1.08,
  margin: 0,
};

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
export const transition: SlideTransition = {
  duration: 240,
  exit: { duration: 240, easing: EASE_IN, keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: { duration: 240, easing: EASE_OUT, keyframes: [{ opacity: 0 }, { opacity: 1 }] },
};

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ───────────────────────── Pieces ───────────────────────── */

const Em = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      fontStyle: 'italic',
      padding: '0 0.08em',
      background: `linear-gradient(transparent 60%, ${TOR_SOFT} 60%, ${TOR_SOFT} 92%, transparent 92%)`,
    }}
  >
    {children}
  </span>
);

const Eyebrow = ({ children, top = 96 }: { children: ReactNode; top?: number }) => (
  <div
    style={{
      position: 'absolute',
      left: PAD_X,
      top,
      fontFamily: MONO,
      fontSize: 26,
      fontWeight: 500,
      color: TOR,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
    }}
  >
    {children}
  </div>
);

const Title = ({ children, top = 150, size = 80, width = 1680 }: { children: ReactNode; top?: number; size?: number; width?: number }) => (
  <h1 style={{ ...HEAD, position: 'absolute', left: PAD_X, top, width, fontSize: size }}>{children}</h1>
);

// Concentric onion rings, the Tor nod. Centred on (cx, cy) inside its own SVG box.
const Onion = ({ size, style, stroke = TOR, rings = 6 }: { size: number; style?: CSSProperties; stroke?: string; rings?: number }) => {
  const c = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: 'absolute', ...style }} aria-hidden>
      {Array.from({ length: rings }, (_, i) => {
        const r = c - 4 - i * ((c - 20) / rings);
        return <circle key={i} cx={c} cy={c} r={r} fill="none" stroke={stroke} strokeWidth={i === rings - 1 ? 6 : 3} opacity={0.18 + (i / rings) * 0.6} />;
      })}
    </svg>
  );
};

// A simple onion bulb, the Tor nod in place of a logo file.
const OnionGlyph = ({ height }: { height: number }) => (
  <svg height={height} viewBox="0 0 100 130" style={{ display: 'block' }} aria-label="Tor">
    <path d="M50 4 C 52 16 58 22 66 26" fill="none" stroke={TOR} strokeWidth={6} strokeLinecap="round" />
    <path d="M50 22 C 70 40 96 58 96 84 A 46 44 0 0 1 4 84 C 4 58 30 40 50 22 Z" fill={TOR_DEEP} />
    <path d="M50 40 C 64 54 80 66 80 86 A 30 30 0 0 1 20 86 C 20 66 36 54 50 40 Z" fill="none" stroke={TOR_SOFT} strokeWidth={5} />
    <path d="M50 60 C 58 68 64 76 64 88 A 14 14 0 0 1 36 88 C 36 76 42 68 50 60 Z" fill={TOR_SOFT} />
  </svg>
);

// Right-edge band: deep Tor purple with onion rings bleeding off it.
const OnionBand = () => (
  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 168, background: TOR_DEEP, overflow: 'hidden' }}>
    <Onion size={420} stroke={TOR_SOFT} style={{ left: -126, top: 120 }} />
    <Onion size={300} stroke={TOR_SOFT} rings={5} style={{ left: -66, top: 640 }} />
  </div>
);

const Footer = ({ band = false }: { band?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        right: band ? 168 + 60 : PAD_X,
        bottom: 44,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: 22,
        fontWeight: 500,
        color: MUTED,
      }}
    >
      <img src={cakeLogo} alt="Cake Wallet" style={{ height: 34, display: 'block' }} />
      <span>State of the Onion 2026 · @sethforprivacy</span>
      <span style={{ fontFamily: MONO, fontSize: 26 }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const Source = ({ children }: { children: ReactNode }) => (
  <div style={{ position: 'absolute', left: PAD_X, right: PAD_X, bottom: 100, fontFamily: MONO, fontSize: 19, color: MUTED }}>{children}</div>
);

/* ── 1 · Intro ─────────────────────────────────────────── */

const Intro: Page = () => (
  <div style={{ ...root, background: GRADIENT_BG }}>
    <OnionBand />
    <Eyebrow top={180}>State of the Onion · 2026</Eyebrow>
    <h1 style={{ ...HEAD, position: 'absolute', left: PAD_X, top: 250, fontSize: 150, lineHeight: 1.02 }}>
      Hi, I’m <Em>Seth</Em>.
    </h1>
    <p style={{ position: 'absolute', left: PAD_X, top: 470, width: 860, margin: 0, fontSize: 38, lineHeight: 1.45, color: MUTED }}>
      COO at Cake Wallet: open-source, self-custodial, for Monero, Bitcoin, Litecoin, Zcash and more.
    </p>
    <div style={{ position: 'absolute', left: PAD_X, top: 690, display: 'flex', flexDirection: 'column', gap: 18, fontSize: 32 }}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'baseline' }}>
        <span style={{ fontFamily: MONO, color: TOR, width: 40 }}>01</span>Local AI for privacy and human-rights activists
      </div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'baseline' }}>
        <span style={{ fontFamily: MONO, color: TOR, width: 40 }}>02</span>Tor + privacy coins = freedom money
      </div>
    </div>
    {/* Cake + Tor inside the onion */}
    <div style={{ position: 'absolute', left: 1090, top: 440, width: 440, height: 440 }}>
      <Onion size={440} style={{ left: 0, top: 0 }} rings={4} />
      <div
        style={{
          position: 'absolute',
          left: 75,
          top: 75,
          width: 290,
          height: 290,
          borderRadius: '50%',
          background: WHITE,
          border: `6px solid ${TOR_DEEP}`,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        <img src={cakeMark} alt="Cake Wallet" style={{ height: 104, display: 'block' }} />
        <span style={{ fontSize: 44, fontWeight: 300, color: MUTED, lineHeight: 1 }}>+</span>
        <OnionGlyph height={104} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: PAD_X, bottom: 96, display: 'flex', alignItems: 'center', gap: 32 }}>
      <img src={cakeLogo} alt="Cake Wallet" style={{ height: 52, display: 'block' }} />
    </div>
  </div>
);

/* ── 2 · Local AI since Kimi K3 ────────────────────────── */

const RELEASES: { date: string; model: string; start?: boolean; tier?: string; fresh?: boolean }[] = [
  { date: 'JUL 27', model: 'Kimi K3', start: true },
  { date: 'JUL 31', model: 'DeepSeek V4 Flash' },
  { date: 'AUG 14', model: 'Qwen 3.8 27B' },
  { date: 'AUG 25', model: 'GLM 5.3' },
  { date: 'AUG 26', model: 'Qwen 3.8 Flash Next', tier: 'one 128 GB box' },
  { date: 'SEP 21', model: 'MiMo V2.6 Flash' },
  { date: 'OCT 17', model: 'DeepSeek V4.1 Flash 1017', tier: 'two boxes' },
  { date: 'NOV 2', model: 'Kimi K3.1 Pro' },
  { date: 'NOV 20', model: 'Inkling 2 Mini', tier: '32 GB laptop' },
  { date: 'DEC 3', model: 'Qwen 4 35B-A3B', fresh: true },
];

const TNode = ({ i, x, date, model, start, tier, fresh }: { i: number; x: number; date: string; model: string; start?: boolean; tier?: string; fresh?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const animate = useIsActivePage();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!animate || reduced()) {
      el.style.opacity = '1';
      return;
    }
    const anim = el.animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 420, delay: 200 + i * 220, easing: EASE_OUT, fill: 'both' },
    );
    return () => anim.cancel();
  }, [animate, i]);
  const up = i % 2 === 0;
  const hot = start || !!tier || fresh;
  return (
    <div ref={ref} style={{ position: 'absolute', left: x, top: 0, height: '100%', width: 0 }}>
      {start && <div style={{ position: 'absolute', left: -34, top: 'calc(50% - 34px)', width: 68, height: 68, borderRadius: '50%', border: `4px solid ${TOR_DEEP}`, boxSizing: 'border-box' }} />}
      <div style={{ position: 'absolute', left: -20, top: 'calc(50% - 20px)', width: 40, height: 40, borderRadius: '50%', background: hot ? TOR : LAVENDER }} />
      <div style={{ position: 'absolute', left: -120, width: 240, textAlign: 'center', [up ? 'bottom' : 'top']: 'calc(50% + 52px)' }}>
        <div style={{ fontFamily: MONO, fontSize: 24, color: MUTED, marginBottom: 8 }}>{date}</div>
        <div style={{ fontSize: 31, fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.01em' }}>{model}</div>
        {tier && (
          <div style={{ display: 'inline-block', marginTop: 10, background: TOR_MIST, color: TOR_DEEP, borderRadius: 999, padding: '4px 14px', fontFamily: MONO, fontSize: 20 }}>
            runs on {tier}
          </div>
        )}
        {start && (
          <div style={{ display: 'inline-block', marginTop: 10, background: TOR_DEEP, color: WHITE, borderRadius: 999, padding: '4px 14px', fontFamily: MONO, fontSize: 20 }}>
            where I jumped in
          </div>
        )}
        {fresh && (
          <div style={{ display: 'inline-block', marginTop: 10, background: TOR, color: WHITE, borderRadius: 999, padding: '4px 14px', fontFamily: MONO, fontSize: 20 }}>
            just released
          </div>
        )}
      </div>
    </div>
  );
};

const LocalAI: Page = () => {
  const x0 = 130;
  const step = (1500 - 2 * x0) / (RELEASES.length - 1);
  return (
    <div style={root}>
      <Eyebrow>Open-weight releases · July → December 2026</Eyebrow>
      <Title>
        Local AI since <Em>Kimi K3</Em>.
      </Title>
      <div style={{ position: 'absolute', left: PAD_X, top: 340, width: 1500, height: 480 }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 4, marginTop: -2, background: EDGE, borderRadius: 2 }} />
        {RELEASES.map((r, i) => (
          <TNode key={r.model} i={i} x={x0 + i * step} {...r} />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: PAD_X,
          right: PAD_X,
          top: 838,
          minHeight: 96,
          boxSizing: 'border-box',
          borderRadius: 'var(--osd-radius)',
          background: TOR_DEEP,
          color: WHITE,
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          fontSize: 34,
          fontWeight: 600,
        }}
      >
        <span>20 major open-weight releases since late July.</span>
        <span style={{ fontWeight: 500, color: TOR_SOFT }}>Your prompts never leave your box.</span>
      </div>
      <Source>Public weight dates from Hugging Face commit history, retrieved 2026-11-20 · Qwen 4 35B-A3B: huggingface.co/Qwen, 2026-12-03</Source>
      <Footer />
    </div>
  );
};

/* ── 3 · Onionbalance + the Tor toggle ──────────────────── */

// A cropped region of a 1080-wide phone screenshot, scaled to `w`, with optional highlight boxes (source px).
const Crop = ({
  src,
  y0,
  y1,
  w,
  marks = [],
}: {
  src: string;
  y0: number;
  y1: number;
  w: number;
  marks?: { y: number; h: number }[];
}) => {
  const s = w / 1080;
  return (
    <div style={{ position: 'relative', width: w, height: (y1 - y0) * s, overflow: 'hidden', borderRadius: 'var(--osd-radius)', boxShadow: '0 18px 40px rgba(49,41,56,0.22)' }}>
      <img src={src} alt="" style={{ position: 'absolute', left: 0, top: -y0 * s, width: 1080 * s, display: 'block' }} />
      {marks.map((m) => (
        <div
          key={m.y}
          style={{
            position: 'absolute',
            left: 30 * s,
            right: 30 * s,
            top: (m.y - y0) * s,
            height: m.h * s,
            border: `5px solid #C58CF0`,
            borderRadius: 22,
            boxSizing: 'border-box',
          }}
        />
      ))}
    </div>
  );
};

const FLEETS: { coin: string; nodes: number; onion: string }[] = [
  { coin: 'Monero', nodes: 10, onion: 'cakexmr…' },
  { coin: 'Zcash', nodes: 4, onion: 'cakezec…' },
  { coin: 'Bitcoin', nodes: 2, onion: 'cakebtc…' },
  { coin: 'Litecoin', nodes: 2, onion: 'cakeltc…' },
  { coin: 'mempool', nodes: 2, onion: 'cakemem…' },
];

// Wallet → one stable .onion → many backends.
const Fanout = () => {
  const W = 880;
  const H = 260;
  const nodes = 10;
  const nx = 770;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }} aria-hidden>
      {Array.from({ length: nodes }, (_, i) => {
        const y = 20 + i * ((H - 40) / (nodes - 1));
        return <path key={i} d={`M 560 ${H / 2} C 660 ${H / 2}, 680 ${y}, ${nx} ${y}`} fill="none" stroke={TOR} strokeWidth={2.5} opacity={0.55} />;
      })}
      {Array.from({ length: nodes }, (_, i) => {
        const y = 20 + i * ((H - 40) / (nodes - 1));
        return <circle key={i} cx={nx + 8} cy={y} r={9} fill={TOR} />;
      })}
      <text x={nx + 30} y={H / 2 - 8} fontFamily={MONO} fontSize={22} fill={FONDANT}>10</text>
      <text x={nx + 30} y={H / 2 + 20} fontFamily={MONO} fontSize={18} fill={MUTED}>nodes</text>
      {/* wallet */}
      <rect x={0} y={H / 2 - 40} width={190} height={80} rx={20} fill={WHITE} />
      <text x={95} y={H / 2 + 9} textAnchor="middle" fontSize={28} fontWeight={700} fill={FONDANT} fontFamily="'Wix Madefor Text', sans-serif">Your wallet</text>
      <line x1={190} y1={H / 2} x2={250} y2={H / 2} stroke={FONDANT} strokeWidth={3} />
      {/* frontend onion */}
      <rect x={250} y={H / 2 - 44} width={310} height={88} rx={44} fill={TOR_DEEP} />
      <text x={405} y={H / 2 + 10} textAnchor="middle" fontSize={28} fill={WHITE} fontFamily={MONO}>cakexmr….onion</text>
    </svg>
  );
};

const Onions: Page = () => (
  <div style={root}>
    <Eyebrow>Onionbalance in Cake Wallet</Eyebrow>
    <Title size={72} width={1000}>
      One <Em>.onion</Em> per coin.
      <br />
      Every node behind it.
    </Title>
    <div style={{ position: 'absolute', left: PAD_X, top: 360 }}>
      <Fanout />
    </div>
    <div style={{ position: 'absolute', left: PAD_X, top: 650, width: 980, display: 'flex', gap: 12, flexWrap: 'nowrap' }}>
      {FLEETS.map((f) => (
        <div key={f.coin} style={{ background: WHITE, borderRadius: 18, padding: '12px 18px', display: 'flex', alignItems: 'baseline', gap: 10, whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 26, fontWeight: 700 }}>{f.coin}</span>
          <span style={{ fontFamily: MONO, fontSize: 22, color: TOR }}>×{f.nodes}</span>
        </div>
      ))}
    </div>
    <p style={{ position: 'absolute', left: PAD_X, top: 740, width: 960, margin: 0, fontSize: 28, lineHeight: 1.45, color: MUTED }}>
      Two Onionbalance hosts, active-active, only publish descriptors. Your traffic goes straight to a node. One dies, the address keeps working.
    </p>
    {/* Right column: the app */}
    <div style={{ position: 'absolute', left: 1160, top: CAM, width: 600, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontFamily: MONO, fontSize: 24, color: TOR }}>Settings → Connections</div>
      <Crop src={torToggle} y0={480} y1={905} w={600} marks={[{ y: 762, h: 128 }]} />
      <div style={{ fontFamily: MONO, fontSize: 24, color: TOR, marginTop: 10 }}>Monero → Manage nodes</div>
      <Crop src={torNodes} y0={875} y1={1222} w={600} marks={[{ y: 1030, h: 186 }]} />
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD_X,
        width: 980,
        top: 860,
        minHeight: 86,
        boxSizing: 'border-box',
        borderRadius: 'var(--osd-radius)',
        background: TOR_DEEP,
        color: WHITE,
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        fontSize: 29,
        fontWeight: 600,
      }}
    >
      One toggle. Tor is built in: no Orbot, no onion address to paste.
    </div>
    <Footer />
  </div>
);

/* ── 4 · Thank you ─────────────────────────────────────── */

// https://cakewallet.com, qrencode -l H (30% recovery) so the Cake mark can sit over the middle.
const QR_ROWS = [
  '11111110011000101110101111111',
  '10000010011100100001101000001',
  '10111010011110000010101011101',
  '10111010001000111101001011101',
  '10111010111000001101001011101',
  '10000010000111101001101000001',
  '11111110101010101010101111111',
  '00000000100110011110100000000',
  '00110011100000100001011010000',
  '01100000100110111000011010001',
  '11000011110000110110001101110',
  '10101100011010000001100100001',
  '00101110110000001011010100111',
  '01111001000101011111001101101',
  '00110111011111101001110111011',
  '01111001001010010001011011001',
  '00101011111101000110110011010',
  '01101000111110001110100100100',
  '10101011100001110000101110000',
  '00000001001010011011011001101',
  '01000111010101010000111111111',
  '00000000111011110110100011001',
  '11111110100101000111101010110',
  '10000010001110111100100010011',
  '10111010010100111110111111100',
  '10111010100000100111000011010',
  '10111010100110010100100101001',
  '10000010000000001000110011010',
  '11111110011011000101111100010',
];

const StyledQR = ({ size }: { size: number }) => {
  const n = QR_ROWS.length;
  const q = 1; // quiet zone, in modules (the white card adds more)
  const t = n + 2 * q;
  const lo = Math.floor(n / 2) - 4;
  const hi = Math.floor(n / 2) + 4;
  const finder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  const hole = (r: number, c: number) => r >= lo && r <= hi && c >= lo && c <= hi;
  const dots: ReactNode[] = [];
  QR_ROWS.forEach((row, r) =>
    [...row].forEach((bit, c) => {
      if (bit !== '1' || finder(r, c) || hole(r, c)) return;
      dots.push(<rect key={`${r}-${c}`} x={c + q + 0.08} y={r + q + 0.08} width={0.84} height={0.84} rx={0.42} fill={FONDANT} />);
    }),
  );
  const eyes: [number, number][] = [[0, 0], [0, n - 7], [n - 7, 0]];
  const markH = 6.4;
  const markW = (markH * 226) / 302;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${t} ${t}`} style={{ display: 'block' }} role="img" aria-label="QR code for cakewallet.com">
      {dots}
      {eyes.map(([r, c]) => (
        <g key={`${r}-${c}`}>
          <rect x={c + q + 0.5} y={r + q + 0.5} width={6} height={6} rx={1.9} fill="none" stroke={TOR_DEEP} strokeWidth={1} />
          <rect x={c + q + 2} y={r + q + 2} width={3} height={3} rx={0.9} fill={TOR} />
        </g>
      ))}
      <rect x={lo + q + 0.3} y={lo + q + 0.3} width={hi - lo + 0.4} height={hi - lo + 0.4} rx={2.2} fill={WHITE} stroke={TOR_SOFT} strokeWidth={0.25} />
      <image href={cakeMark} x={t / 2 - markW / 2} y={t / 2 - markH / 2} width={markW} height={markH} />
    </svg>
  );
};

const Thanks: Page = () => (
  <div style={{ ...root, background: GRADIENT_BG }}>
    <OnionBand />
    <Eyebrow top={200}>State of the Onion · 2026</Eyebrow>
    <h1 style={{ ...HEAD, position: 'absolute', left: PAD_X, top: 270, fontSize: 150, lineHeight: 1.02 }}>
      Thank <Em>you</Em>.
    </h1>
    <p style={{ position: 'absolute', left: PAD_X, top: 470, width: 860, margin: 0, fontSize: 40, lineHeight: 1.45, color: MUTED }}>
      Get Cake Wallet. Tor is built in, one toggle away.
    </p>
    <div style={{ position: 'absolute', left: PAD_X, top: 700, display: 'flex', alignItems: 'center', gap: 32 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: 40, fontWeight: 700 }}>Seth For Privacy</span>
        <span style={{ fontFamily: MONO, fontSize: 26, color: MUTED }}>sethforprivacy.com · @sethforprivacy</span>
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: 1020,
        top: CAM - 40,
        background: WHITE,
        borderRadius: 'var(--osd-radius)',
        padding: 36,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 22,
        boxShadow: '0 18px 40px rgba(49,41,56,0.18)',
      }}
    >
      <StyledQR size={400} />
      <span style={{ fontFamily: MONO, fontSize: 30, color: TOR_DEEP }}>cakewallet.com</span>
    </div>
    <Footer band />
  </div>
);

/* ═════════════════════════ Notes ═════════════════════════ */

export const notes: (string | undefined)[] = [
  `Slim intro. Seth, COO at Cake Wallet. Two things today: local AI as a tool for privacy and human-rights activists (your prompts can't be subpoenaed, logged or leaked if they never leave your machine), and how Cake makes Tor the easy path.`,
  `Kimi K3 (Jul 27) is where I jumped in. Since then: 20 major open-weight releases, the newest Qwen 4 35B-A3B on Dec 3 (35B MoE, 3B active: laptop-class). Inkling 2 Mini runs on a 32 GB laptop, Qwen 3.8 Flash Next on one 128 GB box, DeepSeek V4.1 Flash 1017 (frontier-class agents) across two. Same ethos as Tor: your thoughts don't go to someone else's server.`,
  `Every coin fleet (Monero x10 across US/EU/Asia, Zcash x4, Bitcoin, Litecoin, mempool x2 each) sits behind ONE stable onion via Onionbalance. Each node runs a tor sidecar as a backend instance; two Onionbalance hosts (USA + EU) run active-active with the same keys and only merge + publish descriptors, so rendezvous goes straight to the nodes. Tuned: refetch every 3 min, republish at least every 15 min, drop a backend after 20 min stale, 4 intros per backend capped at 18. In the app: Settings → Connections → Enable built-in Tor. Default node list already carries "Cake Wallet (Tor)".`,
  `Thank you. QR goes to cakewallet.com.`,
];

/* ═════════════════════════ Export ═════════════════════════ */

export const meta: SlideMeta = {
  title: 'State of the Onion 2026 — Cake Wallet',
  createdAt: '2026-12-04T00:00:00.000Z',
};

export default [Intro, LocalAI, Onions, Thanks] satisfies Page[];
