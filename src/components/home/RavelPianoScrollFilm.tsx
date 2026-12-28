"use client";

import { useEffect, useRef } from "react";

const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

type Pt = [number, number];

const TIME_CURVE: Pt[] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: Pt[] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: Pt[] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const seg = (s: number, a: number, b: number) => clamp((s - a) / (b - a), 0, 1);
const easeOutCubic = (k: number) => 1 - Math.pow(1 - k, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function makeMonotoneHermite(pts: Pt[]) {
  const n = pts.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number) => {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    let i = 0;
    while (i < n - 2 && x > pts[i + 1][0]) i++;
    const h = pts[i + 1][0] - pts[i][0];
    const t = (x - pts[i][0]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * pts[i][1] + h10 * h * m[i] + h01 * pts[i + 1][1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const f = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(f * 6, f * 6 + 6)}`;
}

/**
 * Draws one 1600x900 logical frame of the procedural musical landscape film
 * adapted from Ravel's 5-beat scroll-scrubbed narrative to MiPrimerTecladoMusical.com:
 * 0–4.75s: Ivory grand-piano key hills + scarlet felt sphere & red sound-thread
 * 4.75–6.95s: Deep cobalt wave of 61 velocity-sensitive illuminated keys
 * 6.95–10.7s: Warm ochre graded-hammer 88-key wooden dunes
 * 10.7–11.25s: Macro close-up of red Steinway damper felt, hammers & acoustic strings
 * 11.25–15s: Full pullback reveal of the complete home piano studio with 3 musicians
 */
function renderMusicalFrame(ctx: CanvasRenderingContext2D, timeSec: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(timeSec * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  // Beat blend weights
  const pCobalt = seg(timeSec, 2.2, 4.75);
  const pOchre = seg(timeSec, 5.4, 7.15);
  const pMacro = seg(timeSec, 8.8, 10.75);
  const pReveal = seg(timeSec, 11.4, 14.2);

  // Sky backdrop
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle acoustic paper grain / staff lines in upper sky
  ctx.save();
  ctx.strokeStyle = "rgba(16, 13, 12, 0.055)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const y = 140 + i * 26 - timeSec * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(W * 0.33, y + 18, W * 0.66, y - 18, W, y + 6);
    ctx.stroke();
  }
  ctx.restore();

  // Horizontal camera travel across the 3 musical terrains (ivory -> cobalt -> ochre)
  const travel = timeSec * 190;

  // SCENE 1–3: World of Ivory Piano Hills, Cobalt 61-Key Wave, Ochre 88-Hammer Dunes
  if (pReveal < 0.96) {
    ctx.save();
    ctx.globalAlpha = 1 - pReveal * 0.92;

    // 1. Back Ivory Hills (acoustic piano keybed contour)
    const hillShift = travel * 0.42;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const wx = x + hillShift;
      const y =
        460 +
        Math.sin(wx * 0.0042) * 78 +
        Math.cos(wx * 0.0085) * 32 -
        pMacro * 110;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    const ivoryGrad = ctx.createLinearGradient(0, 360, 0, H);
    ivoryGrad.addColorStop(0, "#f5ede7");
    ivoryGrad.addColorStop(1, "#d9c8be");
    ctx.fillStyle = ivoryGrad;
    ctx.fill();

    // Ribbed ivory key seams on the hills
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = "rgba(16, 13, 12, 0.09)";
    ctx.lineWidth = 2;
    const step = 44;
    const offset = -(hillShift % step);
    for (let x = offset; x < W + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 340);
      ctx.lineTo(x - 28, H);
      ctx.stroke();
    }
    // Stylized ebony sharp-key monoliths along the crest
    for (let i = 0; i < 24; i++) {
      const idxInOctave = i % 7;
      if (idxInOctave === 2 || idxInOctave === 6) continue;
      const bx = i * 96 - (hillShift % (96 * 7)) + 160;
      if (bx < -80 || bx > W + 80) continue;
      const crestY = 452 + Math.sin((bx + hillShift) * 0.0042) * 76 - pMacro * 110;
      ctx.fillStyle = "#181312";
      ctx.beginPath();
      ctx.roundRect(bx, crestY - 12, 26, 78, 6);
      ctx.fill();
    }
    ctx.restore();

    // 2. Cobalt 61-Key Dynamic Wave (rises on beat 1: s1 "Sensible.")
    if (pCobalt > 0.02 && pOchre < 0.98) {
      ctx.save();
      const waveAlpha = clamp(pCobalt * (1 - pOchre * 0.85), 0, 1);
      ctx.globalAlpha *= waveAlpha;
      const waveYBase = lerp(H + 140, 505, pCobalt) + pOchre * 160;

      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) {
        const wx = x + travel * 0.72;
        const y =
          waveYBase +
          Math.sin(wx * 0.007) * 86 +
          Math.sin(wx * 0.015 + 1.2) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const cobaltGrad = ctx.createLinearGradient(0, waveYBase - 90, 0, H);
      cobaltGrad.addColorStop(0, "#123bc7");
      cobaltGrad.addColorStop(0.55, "#0a2a9c");
      cobaltGrad.addColorStop(1, "#06185e");
      ctx.fillStyle = cobaltGrad;
      ctx.fill();

      // Illuminated 61-key touch bars riding the cobalt wave
      for (let i = 0; i < 28; i++) {
        const kx = i * 64 - ((travel * 0.72) % 64);
        const wy =
          waveYBase +
          Math.sin((kx + travel * 0.72) * 0.007) * 86 +
          Math.sin((kx + travel * 0.72) * 0.015 + 1.2) * 28;
        const glow = 0.25 + 0.5 * Math.pow(Math.max(0, Math.sin(i * 0.55 + timeSec * 2.2)), 2);
        ctx.fillStyle = `rgba(236, 224, 216, ${glow})`;
        ctx.fillRect(kx, wy + 12, 22, 110);
      }
      ctx.restore();
    }

    // 3. Ochre 88-Key Graded Hammer Dunes (rises on beat 2: s2 "Contrapesado.")
    if (pOchre > 0.02) {
      ctx.save();
      ctx.globalAlpha *= pOchre * (1 - pMacro * 0.45);
      const duneBase = lerp(H + 160, 540, pOchre);

      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) {
        const wx = x + travel * 0.58;
        const y =
          duneBase +
          Math.cos(wx * 0.0052) * 74 +
          Math.sin(wx * 0.011) * 26;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const ochreGrad = ctx.createLinearGradient(0, duneBase - 80, 0, H);
      ochreGrad.addColorStop(0, "#d8a34a");
      ochreGrad.addColorStop(0.5, "#9c620a");
      ochreGrad.addColorStop(1, "#5c3600");
      ctx.fillStyle = ochreGrad;
      ctx.fill();

      // Cascading graded piano hammer heads along the dune
      for (let i = 0; i < 22; i++) {
        const hx = i * 78 - ((travel * 0.58) % 78);
        const hy = duneBase + Math.cos((hx + travel * 0.58) * 0.0052) * 74;
        ctx.fillStyle = "#f2e5d5";
        ctx.beginPath();
        ctx.roundRect(hx, hy - 22, 16, 46, 8);
        ctx.fill();
        ctx.fillStyle = "#c8101a";
        ctx.fillRect(hx + 2, hy + 18, 12, 6);
      }
      ctx.restore();
    }

    // 4. Continuous Scarlet Harmonic Sound-Thread trailing behind the sphere
    const ballX =
      timeSec < 4.75
        ? lerp(780, 1160, seg(timeSec, 0.3, 4.75))
        : timeSec < 7.9
          ? lerp(1160, 540, seg(timeSec, 4.75, 7.9))
          : lerp(540, 820, seg(timeSec, 7.9, 10.75));
    const ballY =
      timeSec < 4.75
        ? 535 - Math.sin(seg(timeSec, 0.4, 4.75) * Math.PI) * 210
        : timeSec < 7.9
          ? 410 + Math.sin(seg(timeSec, 4.75, 7.9) * Math.PI) * 145
          : lerp(555, 450, seg(timeSec, 7.9, 10.75));
    const ballR = lerp(82, 46, pCobalt) + pMacro * 24;

    ctx.save();
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-40, 650);
    ctx.bezierCurveTo(
      ballX * 0.32,
      620 + Math.sin(timeSec * 1.4) * 75,
      ballX * 0.68,
      ballY + 120,
      ballX,
      ballY
    );
    ctx.stroke();
    ctx.restore();

    // 5. Giant Scarlet Felt / Harmonic Sphere (the signature Ravel visual anchor)
    ctx.save();
    ctx.translate(ballX, ballY);
    ctx.rotate(timeSec * 1.35);

    const sphereGrad = ctx.createRadialGradient(-ballR * 0.3, -ballR * 0.3, ballR * 0.1, 0, 0, ballR);
    sphereGrad.addColorStop(0, "#e6242f");
    sphereGrad.addColorStop(0.65, "#c8101a");
    sphereGrad.addColorStop(1, "#7d070d");
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(0, 0, ballR, 0, Math.PI * 2);
    ctx.fill();

    // 5 dark-red curved acoustic coil strokes
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = Math.max(2.5, ballR * 0.055);
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.arc(k * ballR * 0.22, 0, ballR * 0.86, -1.15, 1.15);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // SCENE 4: Macro Beat ("Escucha." at 10.7–11.25s) — Red damper felt strip + strings + keybed
  if (pMacro > 0.05 && pReveal < 0.85) {
    ctx.save();
    const macroAlpha = pMacro * (1 - seg(timeSec, 11.4, 13.0));
    ctx.globalAlpha = clamp(macroAlpha, 0, 1);

    // Dark piano soundboard wood & copper strings
    ctx.fillStyle = "#221814";
    ctx.fillRect(0, 0, W, H);

    // Acoustic bronze strings
    ctx.strokeStyle = "rgba(216, 163, 74, 0.45)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 36; i++) {
      const sx = 80 + i * 44;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx - 90, H);
      ctx.stroke();
    }

    // Signature Steinway scarlet red keybed felt bar
    ctx.fillStyle = "#c8101a";
    ctx.fillRect(0, 480, W, 38);

    // Macro ivory & ebony keys below the red felt bar
    for (let i = 0; i < 16; i++) {
      const kx = i * 104;
      ctx.fillStyle = "#f5ede7";
      ctx.fillRect(kx + 3, 518, 98, 382);
      if (i % 7 !== 2 && i % 7 !== 6) {
        ctx.fillStyle = "#100d0c";
        ctx.beginPath();
        ctx.roundRect(kx + 72, 518, 56, 225, [0, 0, 8, 8]);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // SCENE 5: Pullback Reveal (11.25–15s, s4: "Tu primer" ... "teclado.")
  if (pReveal > 0.02) {
    ctx.save();
    ctx.globalAlpha = clamp(pReveal, 0, 1);
    const scale = lerp(1.38, 1.0, easeOutCubic(pReveal));
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-W / 2, -H / 2);

    // Warm editorial studio backdrop
    ctx.fillStyle = "#e7d7cf";
    ctx.fillRect(0, 0, W, H);

    // Subtle sunlit studio floor plane
    ctx.fillStyle = "#d9c5ba";
    ctx.fillRect(0, 680, W, 220);

    // Three joyful minimalist musicians framed cleanly between "Tu primer" (left) and "teclado." (right)
    const people = [
      { cx: 615, cy: 350, color: "#0a2a9c", scale: 0.92 }, // Cobalt learner
      { cx: 800, cy: 325, color: "#100d0c", scale: 1.04 }, // Center pianist
      { cx: 985, cy: 355, color: "#c9922b", scale: 0.9 }, // Ochre child/teen
    ];
    for (const p of people) {
      ctx.save();
      ctx.translate(p.cx, p.cy);
      ctx.scale(p.scale, p.scale);
      // Shoulders / torso
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(-64, 58, 128, 170, [56, 56, 12, 12]);
      ctx.fill();
      // Neck & head
      ctx.fillStyle = "#d9a98b";
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      // Hair crown
      ctx.fillStyle = "#1c1512";
      ctx.beginPath();
      ctx.arc(0, -10, 43, Math.PI, Math.PI * 2);
      ctx.fill();
      // Smile arc
      ctx.strokeStyle = "#100d0c";
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 6, 14, 0.25, Math.PI - 0.25);
      ctx.stroke();
      ctx.restore();
    }

    // Centerpiece 88-Key Digital Piano on wooden/Z stand
    const px = 370;
    const py = 520;
    const pw = 860;
    const ph = 92;

    // Stand legs
    ctx.fillStyle = "#1d1816";
    ctx.fillRect(px + 70, py + ph, 26, 185);
    ctx.fillRect(px + pw - 96, py + ph, 26, 185);
    ctx.fillRect(px + 96, py + ph + 115, pw - 192, 16);

    // Sustain pedal on floor
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(774, 770, 56, 22, 6);
    ctx.fill();
    ctx.fillStyle = "#b8b0aa";
    ctx.fillRect(790, 762, 24, 10);

    // Piano chassis
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 14);
    ctx.fill();

    // Red felt strip above keys
    ctx.fillStyle = "#c8101a";
    ctx.fillRect(px + 22, py + 24, pw - 44, 5);

    // Crisp 88-key visual pattern
    const keyAreaW = pw - 44;
    const whiteCount = 36;
    const kw = keyAreaW / whiteCount;
    for (let i = 0; i < whiteCount; i++) {
      ctx.fillStyle = "#fbf7f4";
      ctx.fillRect(px + 22 + i * kw + 1, py + 29, kw - 2, 52);
    }
    for (let i = 0; i < whiteCount - 1; i++) {
      if (i % 7 === 2 || i % 7 === 6) continue;
      ctx.fillStyle = "#100d0c";
      ctx.fillRect(px + 22 + (i + 0.65) * kw, py + 29, kw * 0.62, 31);
    }

    // Iconic red harmonic thread flowing from Middle C to the bottom right exit
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(800, py + 55);
    ctx.bezierCurveTo(960, py + 150, 1280, 680, 1574, 895);
    ctx.stroke();

    // Red felt sphere resting on Middle C
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(800, py + 52, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

export default function RavelPianoScrollFilm() {
  const topRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);

  const sayRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const topEl = topRef.current;
    if (!canvas || !topEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Offscreen 1600x900 buffer so desktop cover & mobile zoom/pan match Ravel 1:1
    const buf = document.createElement("canvas");
    buf.width = 1600;
    buf.height = 900;
    const bctx = buf.getContext("2d");
    if (!bctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const OVERLAY_TIMINGS: [number, number, number, number][] = [
      [-1, -0.5, 0.3, 0.55],
      [1.4, 1.65, 2.05, 2.25],
      [2.85, 3.1, 3.55, 3.75],
      [4.2, 4.32, 4.55, 4.68],
      [5.15, 5.5, 9, 10],
    ];

    let stageHeight = Math.max(window.innerHeight, 1);
    let cssW = window.innerWidth;
    let cssH = window.innerHeight;
    let isMobile = cssW <= 760 || cssH > cssW;
    let railHeight = 200;

    let s = window.scrollY / stageHeight;
    let lastDrawnS = -999;
    let lastFrameIdx = -1;
    let lastTs = performance.now();
    let rafId = 0;

    const measure = () => {
      stageHeight = Math.max(window.innerHeight, 1);
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      isMobile = cssW <= 760 || cssH > cssW;
      const maxDpr = isMobile ? 2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      if (railRef.current) {
        railHeight = Math.max(100, railRef.current.clientHeight);
      }
      lastDrawnS = -999;
      lastFrameIdx = -1;
    };

    const drawToViewport = (timeSec: number) => {
      const frameIdx = clamp(Math.round(timeSec * 24), 0, 360);
      if (frameIdx !== lastFrameIdx) {
        renderMusicalFrame(bctx, timeSec);
        lastFrameIdx = frameIdx;
      }

      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      if (!isMobile) {
        // Desktop: cover-fitted and centered
        const scale = Math.max(cw / 1600, ch / 900);
        const dw = 1600 * scale;
        const dh = 900 * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;
        ctx.drawImage(buf, dx, dy, dw, dh);
      } else {
        // Mobile: bottom-aligned uncropped with exact Ravel zoom(t), pan(t), sky fill & 13% top fade
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const z = evalZoom(timeSec);
        const p = evalPan(timeSec);
        const a = cw / z;
        const h = (a * 900) / 1600;
        const x = clamp(cw / 2 - p * a, cw - a, 0);
        const y = ch - h;
        ctx.drawImage(buf, x, y, a, h);

        const gradH = h * 0.13;
        const g = ctx.createLinearGradient(0, y, 0, y + gradH);
        g.addColorStop(0, sky);
        g.addColorStop(1, "rgba(228,217,212,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, y - 1, cw, gradH + 2);
      }
    };

    const updateOverlaysAndRail = (curS: number) => {
      // Update 5 .say overlays
      for (let i = 0; i < OVERLAY_TIMINGS.length; i++) {
        const el = sayRefs.current[i];
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = OVERLAY_TIMINGS[i];
        const visible = curS >= inFrom && curS <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ravel-ln > span");
        lines.forEach((span, idx) => {
          if (reducedMotion) {
            span.style.transform = "translateY(0%)";
            return;
          }
          const gap = (inTo - inFrom) * 0.18 * idx;
          const a = easeOutCubic(seg(curS, inFrom + gap, inTo + gap));
          const b = seg(curS, outFrom, outTo);
          const ty = (1 - a - b * b) * 112;
          span.style.transform = `translateY(${ty.toFixed(2)}%)`;
        });

        const fadeEls = el.querySelectorAll<HTMLElement>("[data-ravel-fade]");
        fadeEls.forEach((fe) => {
          const a = easeOutCubic(seg(curS, inFrom, inTo));
          const b = seg(curS, outFrom, outTo);
          fe.style.opacity = String(reducedMotion ? 1 : clamp(a * (1 - b), 0, 1));
        });
      }

      // Update right progress rail & rolling scarlet ball
      if (railRef.current && ballRef.current) {
        const p = clamp(curS / 6, 0, 1);
        railRef.current.style.opacity = curS > 6.3 ? "0" : "1";
        ballRef.current.style.transform = `translateY(${(p * railHeight).toFixed(1)}px) rotate(${(p * 900).toFixed(1)}deg)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        s = goal;
      } else {
        s += (goal - s) * (1 - Math.exp(-dt / 0.1));
        if (Math.abs(goal - s) < 0.0003) s = goal;
      }

      if (Math.abs(s - lastDrawnS) > 0.00025) {
        if (s <= 7.1) {
          let filmTime: number;
          if (reducedMotion) {
            filmTime = s < 0.9 ? 0 : s < 2.5 ? 5.04 : s < 4.0 ? 7.62 : s < 5.0 ? 11.0 : 15.0;
          } else {
            filmTime = evalFilmTime(clamp(s, 0, 6));
          }
          drawToViewport(filmTime);
          updateOverlaysAndRail(s);
        } else {
          if (railRef.current) railRef.current.style.opacity = "0";
        }
        lastDrawnS = s;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    // Smooth in-page hash navigation matching Ravel rule (rows centered, > 3 screens instant)
    const onHashClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;
      e.preventDefault();
      const dist = Math.abs(dest.getBoundingClientRect().top);
      const isRow = dest.classList.contains("ravel-row");
      dest.scrollIntoView({
        behavior: dist > stageHeight * 3 || reducedMotion ? "auto" : "smooth",
        block: isRow ? "center" : "start",
      });
      window.history.replaceState(null, "", hash);
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    document.addEventListener("click", onHashClick);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
      document.removeEventListener("click", onHashClick);
    };
  }, []);

  return (
    <>
      {/* Fixed Right Progress Rail */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={ballRef} className="ravel-rail-ball">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="11" fill="#c8101a" />
            <path d="M5 6 C9 9, 9 15, 5 18" stroke="#7d070d" strokeWidth="1.2" fill="none" />
            <path d="M9 3 C13 8, 13 16, 9 21" stroke="#7d070d" strokeWidth="1.2" fill="none" />
            <path d="M13 2.5 C16.5 8, 16.5 16, 13 21.5" stroke="#7d070d" strokeWidth="1.2" fill="none" />
            <path d="M16.5 4.5 C19.5 9, 19.5 15, 16.5 19.5" stroke="#7d070d" strokeWidth="1.2" fill="none" />
            <path d="M3 12 C9 9.5, 15 14.5, 21 12" stroke="#7d070d" strokeWidth="1.2" fill="none" />
          </svg>
        </div>
      </div>

      {/* 700svh Pinned Scroll Film */}
      <div id="top" ref={topRef} className="ravel-top">
        <div className="ravel-stage">
          <canvas
            ref={canvasRef}
            id="film"
            role="img"
            aria-label="Una esfera escarlata de fieltro musical recorre colinas de teclas de marfil, una ola azul cobalto de 61 teclas sensibles y dunas ocre de macillos contrapesados hasta revelar tu primer rincón de piano en casa"
            className="block h-full w-full"
          />

          {/* s0: Opening Beat */}
          <div
            id="s0"
            ref={(el) => {
              sayRefs.current[0] = el;
            }}
            className="ravel-say"
          >
            <div className="absolute left-[20px] right-[40px] top-[92px] md:left-[var(--pad)] md:right-auto md:top-[14%] max-w-[920px]">
              <h1 className="font-display text-[min(14.4vw,92px)] md:text-[clamp(48px,7.2vw,132px)] text-[#100d0c]">
                <span className="ravel-ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ravel-ln">
                  <span>una tecla.</span>
                </span>
              </h1>
              <p className="ravel-sub mt-[0.9em] max-w-[26em]">
                <span className="ravel-ln">
                  <span>Guía en español para elegir y tocar tu primer teclado musical.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt Beat (61 touch-sensitive keys) */}
          <div
            id="s1"
            ref={(el) => {
              sayRefs.current[1] = el;
            }}
            className="ravel-say"
          >
            <div className="absolute left-[20px] right-[40px] top-[92px] md:left-[44%] md:right-[var(--pad)] md:top-[30%]">
              <h2 className="ravel-big text-[min(22vw,140px)] md:text-[clamp(54px,11.2vw,200px)] text-[#0a2a9c]">
                <span className="ravel-ln">
                  <span>Sensible.</span>
                </span>
              </h2>
              <p className="ravel-sub">
                <span className="ravel-ln">
                  <span>61 teclas ligeras que responden a cada matiz.</span>
                </span>
              </p>
              <div data-ravel-fade="true">
                <a href="#teclados-61" className="more">
                  Ver teclados de 61 teclas
                </a>
              </div>
            </div>
          </div>

          {/* s2: Ochre Beat (88 weighted graded-hammer keys) */}
          <div
            id="s2"
            ref={(el) => {
              sayRefs.current[2] = el;
            }}
            className="ravel-say"
          >
            <div className="absolute left-[20px] right-[40px] top-[92px] md:left-[var(--pad)] md:right-auto md:top-[13%]">
              <h2 className="ravel-big text-[min(16vw,118px)] md:text-[clamp(54px,9.6vw,175px)] text-[#7a4a00]">
                <span className="ravel-ln">
                  <span>Contrapesado.</span>
                </span>
              </h2>
              <p className="ravel-sub">
                <span className="ravel-ln">
                  <span>88 teclas con peso real de piano acústico.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Macro Wait/Escucha Beat */}
          <div
            id="s3"
            ref={(el) => {
              sayRefs.current[3] = el;
            }}
            className="ravel-say"
          >
            <div className="absolute left-[50%] top-[54%] md:left-[60%] md:top-[58%]">
              <p className="font-display text-[52px] md:text-[clamp(34px,4.6vw,84px)] text-white drop-shadow">
                <span className="ravel-ln">
                  <span>Escucha.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s4: Final Pullback Reveal Beat */}
          <div
            id="s4"
            ref={(el) => {
              sayRefs.current[4] = el;
            }}
            className="ravel-say"
          >
            <h2 className="font-display absolute left-[20px] right-[40px] top-[92px] flex flex-col text-[min(19vw,120px)] text-[#100d0c] md:left-[var(--pad)] md:right-[calc(var(--pad)+36px)] md:top-[11%] md:flex-row md:justify-between md:text-[clamp(52px,10.2vw,182px)]">
              <span className="ravel-ln">
                <span>Tu primer</span>
              </span>
              <span className="ravel-ln">
                <span>teclado.</span>
              </span>
            </h2>

            <p className="ravel-sub absolute left-[20px] top-[calc(104px+min(38vw,245px))] max-w-[14em] md:left-[var(--pad)] md:top-auto md:bottom-[36px]">
              <span className="ravel-ln">
                <span>Niños, adultos y autodidactas, en una sola guía.</span>
              </span>
            </p>

            <div
              data-ravel-fade="true"
              className="absolute left-[20px] top-[calc(190px+min(38vw,245px))] md:left-auto md:top-auto md:right-[calc(var(--pad)+36px)] md:bottom-[32px]"
            >
              <a href="#recomendador" className="btn">
                Elegir mi teclado
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
