import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECT } from "../config.js";

/**
 * Shark gate.
 * idle   — a dorsal fin circles the waterline under the access card.
 * wrong  — a fin lunges up under the card, red ripple, card shakes.
 * right  — fin dives → jaws strike from top and bottom → CHOMP (shake) →
 *          app mounts behind the closed jaws → jaws open on the app.
 * Calls onAuth() while the jaws are shut and onDone() once they've cleared.
 */

const TEAL = "#008C96";
const T_DIVE = 380, T_STRIKE = 360, T_HOLD = 380, T_OPEN = 520;

function Teeth({ side, teeth }) {
  // Teeth row in a viewBox `teeth*20` wide, stretched to full width.
  const W = teeth * 20;
  const up = side === "top";
  const front = [], back = [];
  for (let i = 0; i < teeth; i++) {
    const x = i * 20 + (up ? 0 : 10);
    const h = 44 + 34 * Math.sin(Math.PI * ((i + 0.5) / teeth));
    if (up) {
      front.push(`M${x},0 L${x + 10},${h} L${x + 20},0 Z`);
      back.push(`M${x + 10},0 L${x + 17},${h * 0.55} L${x + 24},0 Z`);
    } else {
      front.push(`M${x},100 L${x + 10},${100 - h} L${x + 20},100 Z`);
      back.push(`M${x + 4},100 L${x + 11},${100 - h * 0.55} L${x + 18},100 Z`);
    }
  }
  return (
    <svg className={`jp ${side} teeth`} viewBox={`0 0 ${W + 20} 100`} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={`tooth-${side}`} x1="0" y1={up ? "0" : "1"} x2="0" y2={up ? "1" : "0"}>
          <stop offset="0" stopColor="#bdb4a0" /><stop offset="0.55" stopColor="#f2eee3" /><stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <path d={back.join(" ")} fill="#8d8574" />
      <path d={front.join(" ")} fill={`url(#tooth-${side})`} stroke="#5a5244" strokeWidth="0.6" />
    </svg>
  );
}

export default function PasswordGate({ onAuth, onDone }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [lunge, setLunge] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | dive | strike | chomp | open
  const inputRef = useRef(null);
  const [vw, setVw] = useState(() => window.innerWidth);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 450);
    const r = () => setVw(window.innerWidth);
    window.addEventListener("resize", r);
    return () => { clearTimeout(t); window.removeEventListener("resize", r); };
  }, []);

  const teeth = useMemo(() => Math.max(9, Math.round(vw / 46)), [vw]);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const check = () => {
    if (phase !== "idle") return;
    if (pw.toLowerCase().trim() === PROJECT.passcode.toLowerCase()) {
      setError(false);
      if (reduced) { onAuth(); onDone(); return; }
      setPhase("dive");
      const a = T_DIVE, b = a + T_STRIKE, c = b + T_HOLD, d = c + T_OPEN;
      setTimeout(() => setPhase("strike"), a);
      setTimeout(() => { setPhase("chomp"); navigator.vibrate?.(40); }, b);
      setTimeout(() => onAuth(), b + 120);
      setTimeout(() => setPhase("open"), c);
      setTimeout(() => onDone(), d);
    } else {
      setError(true);
      setLunge((n) => n + 1);
      navigator.vibrate?.([20, 40, 20]);
    }
  };

  const closing = phase === "strike" || phase === "chomp";
  const opened = phase === "open";

  return (
    <div className={`gate phase-${phase}`}>
      <style>{CSS}</style>

      {/* Scene (fades out once the jaws close) */}
      <div className="scene">
        <div className="rays" />
        <div className="card-wrap">
          <div key={lunge} className={`card ${error ? "card-error" : ""}`}>
            <svg className="logo" viewBox="0 0 44 32" aria-hidden>
              <path d="M4 28 C14 26 22 18 26 2 C30 14 34 22 42 28 Z" fill={TEAL} />
            </svg>
            <div className="code">{PROJECT.code}</div>
            <div className="title">Sharks Personnel Model</div>
            <input
              ref={inputRef} type="password" value={pw} placeholder="Access code" autoComplete="off" autoCapitalize="off"
              onChange={(e) => { setPw(e.target.value); if (error) setError(false); }}
              onKeyDown={(e) => e.key === "Enter" && check()}
              disabled={phase !== "idle"}
            />
            <div className="err">{error ? "Wrong code. Something's circling." : " "}</div>
            <button type="button" onClick={check} disabled={phase !== "idle"}>Enter the tank</button>
            <div className="conf">CONFIDENTIAL · {PROJECT.entity}</div>
          </div>
        </div>

        {/* Water */}
        <div className="water">
          <svg className="wave wave-a" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
            <path d="M0 20 Q 75 6 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20 V40 H0 Z" />
          </svg>
          <svg className="wave wave-b" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden>
            <path d="M0 22 Q 100 10 200 22 T 400 22 T 600 22 T 800 22 T 1000 22 T 1200 22 V40 H0 Z" />
          </svg>
          <div className="fin-track"><svg className="fin" viewBox="0 0 60 50" aria-hidden><path d="M2 48 C18 44 30 30 34 2 C40 22 48 38 58 48 Z" /></svg></div>
          {lunge > 0 && (
            <div key={`l${lunge}`} className="lunge">
              <svg className="fin" viewBox="0 0 60 50" aria-hidden><path d="M2 48 C18 44 30 30 34 2 C40 22 48 38 58 48 Z" /></svg>
              <span className="ripple r1" /><span className="ripple r2" />
            </div>
          )}
          <div className="bubbles">{Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ left: `${8 + i * 9}%`, animationDelay: `${(i % 5) * 0.06}s` }} />)}</div>
        </div>
      </div>

      {/* Jaws */}
      <div className={`jaws ${closing ? "closing" : ""} ${opened ? "opened" : ""}`}>
        <div className="jp top gum" />
        <div className="jp bottom gum" />
        <Teeth side="top" teeth={teeth} />
        <Teeth side="bottom" teeth={teeth} />
        <div className="chomp-flash" />
      </div>
    </div>
  );
}

const CSS = `
.gate { position: fixed; inset: 0; z-index: 1000; overflow: hidden; font-family: 'DM Sans', system-ui, sans-serif; color: #f0ede5; }
.gate .scene { position: absolute; inset: 0; background: radial-gradient(120% 80% at 50% 0%, #0d2a2e 0%, #061215 45%, #030708 100%); transition: opacity .25s ease; }
.gate.phase-open .scene { opacity: 0; }
.gate.phase-open { pointer-events: none; }
.gate .rays { position: absolute; inset: 0; background: repeating-linear-gradient(100deg, rgba(120,220,220,0.035) 0 40px, transparent 40px 110px); mask-image: linear-gradient(to bottom, #000 0%, transparent 70%); animation: rays 14s linear infinite; }
@keyframes rays { from { background-position: 0 0; } to { background-position: 600px 0; } }

.gate .card-wrap { position: absolute; left: 0; right: 0; top: 0; bottom: 34%; display: flex; align-items: center; justify-content: center; padding: 0 24px; }
.gate .card { width: 100%; max-width: 320px; text-align: center; padding: 26px 22px 18px; border-radius: 14px; background: rgba(8,20,22,0.72); border: 1px solid rgba(0,140,150,0.25); backdrop-filter: blur(6px); box-shadow: 0 20px 60px -20px rgba(0,0,0,.8); animation: cardIn .6s cubic-bezier(.2,.8,.2,1); }
.gate .card-error { animation: shake .42s ease; border-color: rgba(224,97,74,.6); }
@keyframes cardIn { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes shake { 0%,100% { transform: translateX(0) } 20%,60% { transform: translateX(-9px) rotate(-1deg) } 40%,80% { transform: translateX(9px) rotate(1deg) } }
.gate .logo { width: 34px; height: 24px; }
.gate .code { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .3em; color: rgba(0,140,150,.8); margin-top: 6px; }
.gate .title { font-size: 15px; font-weight: 700; margin: 4px 0 16px; letter-spacing: .01em; }
.gate input { width: 100%; padding: 13px 14px; background: #050c0d; border: 1px solid #1d3a3d; border-radius: 8px; color: #f0ede5; font-family: 'JetBrains Mono', monospace; font-size: 16px; letter-spacing: .15em; text-align: center; outline: none; -webkit-appearance: none; transition: border-color .2s; }
.gate input:focus { border-color: ${TEAL}; }
.gate .card-error input { border-color: #E0614A; }
.gate .err { font-size: 12px; color: #E0614A; min-height: 18px; margin: 6px 0 4px; }
.gate button { width: 100%; padding: 13px 0; border-radius: 8px; border: 1px solid rgba(0,140,150,.5); background: rgba(0,140,150,.16); color: #5fd3d9; font-weight: 700; font-size: 14px; letter-spacing: .04em; cursor: pointer; font-family: inherit; }
.gate button:hover { background: rgba(0,140,150,.26); }
.gate .conf { font-family: 'JetBrains Mono', monospace; font-size: 9px; color: #2c4a4d; letter-spacing: .12em; margin-top: 16px; }
.gate.phase-dive .card { transform: scale(.97); transition: transform .3s ease; }

.gate .water { position: absolute; left: 0; right: 0; bottom: 0; height: 34%; background: linear-gradient(to bottom, rgba(0,90,100,0.28), rgba(0,30,35,0.85) 40%, #020506); }
.gate .wave { position: absolute; left: 0; width: 200%; height: 26px; top: -18px; }
.gate .wave path { fill: rgba(0,110,120,0.30); }
.gate .wave-a { animation: wave 7s linear infinite; }
.gate .wave-b { top: -12px; animation: wave 11s linear infinite reverse; }
.gate .wave-b path { fill: rgba(0,70,80,0.55); }
@keyframes wave { from { transform: translateX(0); } to { transform: translateX(-50%); } }

.gate .fin-track { position: absolute; top: -52px; left: 0; width: 100%; height: 50px; animation: patrol 9s ease-in-out infinite; }
.gate .fin-track .fin { position: absolute; left: 0; width: 70px; height: 58px; animation: finFlip 9s step-end infinite; }
.gate .fin path { fill: #2d4c53; stroke: rgba(140,225,230,.55); stroke-width: 1.4; }
@keyframes patrol { 0% { transform: translateX(-12vw); } 50% { transform: translateX(98vw); } 100% { transform: translateX(-12vw); } }
@keyframes finFlip { 0% { transform: scaleX(1); } 50% { transform: scaleX(-1); } }
.gate.phase-dive .fin-track, .gate.phase-strike .fin-track, .gate.phase-chomp .fin-track { animation-play-state: paused; }
.gate.phase-dive .fin-track .fin { transform: translateY(60px) !important; opacity: 0; transition: transform .35s ease-in, opacity .35s ease-in; }

.gate .lunge { position: absolute; left: 50%; top: -46px; width: 0; }
.gate .lunge .fin { position: absolute; left: -30px; width: 60px; height: 50px; animation: lunge .7s cubic-bezier(.2,.9,.3,1) forwards; }
@keyframes lunge { 0% { transform: translateY(46px); opacity: 0; } 30% { transform: translateY(-4px); opacity: 1; } 70% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(50px); opacity: 0; } }
.gate .ripple { position: absolute; left: -40px; top: 36px; width: 80px; height: 16px; border-radius: 50%; border: 2px solid rgba(224,97,74,.7); animation: ripple .8s ease-out forwards; }
.gate .ripple.r2 { animation-delay: .15s; border-color: rgba(224,97,74,.4); }
@keyframes ripple { from { transform: scale(.3); opacity: 1; } to { transform: scale(2.6); opacity: 0; } }

.gate .bubbles span { position: absolute; bottom: 10%; width: 6px; height: 6px; border-radius: 50%; border: 1px solid rgba(160,230,235,.5); opacity: 0; }
.gate.phase-dive .bubbles span, .gate.phase-strike .bubbles span { animation: bubble .6s ease-out forwards; }
@keyframes bubble { from { transform: translateY(0) scale(.6); opacity: .9; } to { transform: translateY(-36vh) scale(1.2); opacity: 0; } }

/* Jaws: gums and teeth are separate layers so both rows of teeth sit above both gums */
.gate .jaws { position: absolute; inset: 0; pointer-events: none; }
.gate .jp { position: absolute; left: -4%; width: 108%; transition: transform ${T_STRIKE}ms cubic-bezier(.7,0,.84,.3); }
.gate .jp.top { transform: translateY(-66vh); }
.gate .jp.bottom { transform: translateY(66vh); }
.gate .jaws.closing .jp { transform: translateY(0); }
.gate .jaws.opened .jp { transition: transform ${T_OPEN}ms cubic-bezier(.3,0,.2,1); }
.gate .jaws.opened .jp.top { transform: translateY(-70vh); }
.gate .jaws.opened .jp.bottom { transform: translateY(70vh); }
.gate .gum { height: 50%; z-index: 1; }
.gate .gum.top { top: 0; background: linear-gradient(to bottom, #050203 0%, #1c0709 62%, #4a1116 100%); border-radius: 0 0 50% 50% / 0 0 22px 22px; }
.gate .gum.bottom { top: 50%; background: linear-gradient(to top, #050203 0%, #1c0709 62%, #4a1116 100%); border-radius: 50% 50% 0 0 / 22px 22px 0 0; }
.gate .teeth { height: 96px; z-index: 2; filter: drop-shadow(0 2px 3px rgba(0,0,0,.6)); }
.gate .teeth.top { top: calc(50% - 30px); }
.gate .teeth.bottom { top: calc(50% - 66px); }
.gate.phase-chomp .jaws { animation: chomp .26s ease-out; }
@keyframes chomp { 0% { transform: translate(0,0) } 25% { transform: translate(-6px, 5px) } 50% { transform: translate(6px,-4px) } 75% { transform: translate(-3px,2px) } 100% { transform: none } }
.gate .chomp-flash { position: absolute; left: 0; right: 0; top: 50%; height: 2px; background: rgba(255,255,255,0); }
.gate.phase-chomp .chomp-flash { animation: flash .3s ease-out; }
@keyframes flash { 0% { background: rgba(255,255,255,.0); box-shadow: none; } 30% { background: rgba(255,255,255,.9); box-shadow: 0 0 30px 8px rgba(95,211,217,.5); } 100% { background: rgba(255,255,255,0); box-shadow: none; } }
@media (prefers-reduced-motion: reduce) { .gate * { animation: none !important; transition: none !important; } }
`;
