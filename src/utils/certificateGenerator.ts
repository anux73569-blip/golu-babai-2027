import { formatExactDateTime } from '../data/gifts';
import { OpenOrder } from '../types';

export interface CertificateOptions {
  order: OpenOrder;
  openedAtIso?: string;
  kissCount?: number;
  grantedPromiseCount?: number;
  totalPromiseCount?: number;
  goluNote?: string;
  wishGranted?: boolean;
}

const HANUMAN_STICKER_SRC = './assets/aistudio/Adorable_Baby_Hanuman_Sticker_83539e1f.png';
const PANDA_BEAR_KISS_SRC = './assets/aistudio/Kawaii_Panda_and_Bear_Hug_Sticker_7b567db7.png';
const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadStickerImage(src: string): Promise<HTMLImageElement | null> {
  if (!imageCache.has(src)) {
    imageCache.set(
      src,
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      })
    );
  }
  return imageCache.get(src)!;
}

function drawHeartPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * 0.35);
  ctx.bezierCurveTo(cx + s * 0.85, cy - s * 0.55, cx + s * 1.45, cy + s * 0.32, cx, cy + s * 1.25);
  ctx.bezierCurveTo(cx - s * 1.45, cy + s * 0.32, cx - s * 0.85, cy - s * 0.55, cx, cy + s * 0.35);
  ctx.closePath();
}

function drawWrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let y = startY;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, cx, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
  return y;
}

function drawBottomLeftNameRef(
  ctx: CanvasRenderingContext2D,
  H: number
) {
  ctx.save();
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255, 250, 245, 0.88)';
  ctx.font = '600 18px "Space Mono", monospace';
  ctx.fillText('GOLU : JAYASHREE MAITY , BABAI : ANANDA JANA', 32, H - 24);
  ctx.restore();
}

function drawDiagonalSunShadow(ctx: CanvasRenderingContext2D, W: number, H: number, strength = 0.24) {
  ctx.save();
  // Top-left shadow wedge
  ctx.fillStyle = `rgba(60, 4, 10, ${strength})`;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W * 0.42, 0);
  ctx.lineTo(0, H * 0.36);
  ctx.closePath();
  ctx.fill();

  // Soft sunlit bright band
  const sun = ctx.createLinearGradient(W * 0.15, 0, W * 0.85, H);
  sun.addColorStop(0, 'rgba(255,255,255,0)');
  sun.addColorStop(0.32, 'rgba(255,255,255,0.22)');
  sun.addColorStop(0.6, 'rgba(255,255,255,0.06)');
  sun.addColorStop(1, 'rgba(40, 2, 8, 0.24)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawMiniLantern(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const halo = ctx.createRadialGradient(0, 10, 10, 0, 10, 105);
  halo.addColorStop(0, 'rgba(254, 240, 138, 0.82)');
  halo.addColorStop(0.45, 'rgba(251, 146, 60, 0.35)');
  halo.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 10, 105, 0, Math.PI * 2);
  ctx.fill();

  const g = ctx.createLinearGradient(0, -56, 0, 58);
  g.addColorStop(0, '#e11d48');
  g.addColorStop(0.45, '#fb923c');
  g.addColorStop(0.9, '#fde047');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-34, -46);
  ctx.bezierCurveTo(-58, -32, -52, 32, -28, 52);
  ctx.lineTo(28, 52);
  ctx.bezierCurveTo(52, 32, 58, -32, 34, -46);
  ctx.quadraticCurveTo(0, -60, -34, -46);
  ctx.closePath();
  ctx.fill();

  // Horizontal ribs
  ctx.strokeStyle = 'rgba(124, 45, 18, 0.25)';
  ctx.lineWidth = 2;
  [-22, 0, 22].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(-42, y);
    ctx.quadraticCurveTo(0, y + 8, 42, y);
    ctx.stroke();
  });

  // Rim
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(-30, 48, 60, 10);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, 52, 10, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* =====================================================================
   DESIGN #1: Crimson Sunlit Velvet + Tilted White Card w/ Heart Arch Cutout
   (Replicating attached image_c7c126b4.png)
   ===================================================================== */
function renderDesignOne(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  opts: CertificateOptions,
  dateLabel: string,
  timeLabel: string,
  kissStickerImg: HTMLImageElement | null
) {
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#c20a0a');
  bg.addColorStop(0.55, '#9d0208');
  bg.addColorStop(1, '#7a0004');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W / 2, H / 2 + 4);
  ctx.rotate(-0.048);

  // Soft shadow under card
  ctx.shadowColor = 'rgba(40,0,0,0.48)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetX = 12;
  ctx.shadowOffsetY = 22;

  // Main tilted ivory white card (fuller size to minimize wasted red space)
  const cw = 1020;
  const ch = 720;
  ctx.fillStyle = '#f8f5f2';
  ctx.fillRect(-cw / 2, -ch / 2, cw, ch);

  // Arch Heart Cutout Tab on top center
  ctx.beginPath();
  ctx.arc(-38, -ch / 2 - 22, 62, 0, Math.PI * 2);
  ctx.arc(38, -ch / 2 - 22, 62, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  // Red cutout heart showing crimson background inside arch
  ctx.fillStyle = '#a80306';
  drawHeartPath(ctx, 0, -ch / 2 - 58, 54);
  ctx.fill();

  // Four corner tiny red hearts
  ctx.fillStyle = '#b90509';
  [
    [-cw / 2 + 34, -ch / 2 + 34],
    [cw / 2 - 34, -ch / 2 + 34],
    [-cw / 2 + 34, ch / 2 - 48],
    [cw / 2 - 34, ch / 2 - 48],
  ].forEach(([hx, hy]) => {
    drawHeartPath(ctx, hx, hy, 12);
    ctx.fill();
  });

  // Scattered quiet editorial captions matching reference layout
  ctx.fillStyle = '#a80306';
  ctx.textAlign = 'center';
  ctx.font = 'italic 600 22px "Playfair Display", Georgia, serif';
  ctx.fillText('MON AMOUR', -cw / 2 + 165, -196);
  ctx.font = '600 22px "Hind Siliguri", sans-serif';
  ctx.fillText('১ম উপহার · শুভ নববর্ষ ২০২৭', 0, -196);

  // Kawaii Panda & Bear Kiss Sticker perched on the top-right corner of Certificate #1
  if (kissStickerImg && kissStickerImg.naturalWidth > 0 && kissStickerImg.naturalHeight > 0) {
    ctx.save();
    const targetH = 195;
    const ratio = kissStickerImg.naturalWidth / kissStickerImg.naturalHeight;
    const targetW = targetH * ratio;
    ctx.translate(345, -245);
    ctx.rotate(0.08);
    ctx.shadowColor = 'rgba(60, 4, 10, 0.28)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 10;
    ctx.drawImage(kissStickerImg, -targetW / 2, -targetH / 2, targetW, targetH);
    ctx.restore();
  } else {
    ctx.font = 'italic 600 22px "Playfair Display", Georgia, serif';
    ctx.fillText('AMOUR', cw / 2 - 170, -190);
  }

  // Decorative calligraphic centerpiece name + subtitle + title
  ctx.fillStyle = '#c10206';
  ctx.font = 'italic 700 84px "Playfair Display", Georgia, serif';
  ctx.fillText('Golu X Babai', 0, -56);

  ctx.fillStyle = '#8b1e25';
  ctx.font = 'italic 600 24px "Playfair Display", Georgia, serif';
  ctx.fillText('For Life - Until we live  ·  LOBU', 0, -14);

  ctx.fillStyle = '#c10206';
  ctx.font = '700 42px "Hind Siliguri", sans-serif';
  ctx.fillText('১,০০০ চুমুর নববর্ষ শুভেচ্ছা', 0, 44);

  // Quote marks flanking body
  ctx.font = '700 58px "Playfair Display", Georgia, serif';
  ctx.fillText('“', -360, 145);
  ctx.fillText('”', 360, 145);

  const rawKiss = Math.max(0, Math.floor(opts.kissCount ?? 0));
  const k = rawKiss.toLocaleString('en-US');
  const extra = rawKiss - 1000;

  // Prominent uncapped total kiss count highlight
  ctx.fillStyle = '#a80306';
  ctx.font = '700 35px "Hind Siliguri", sans-serif';
  ctx.fillText(`গোলুর দেওয়া মোট KISS: ${k} টি 💋`, 0, 118);

  ctx.fillStyle = '#7f1d1d';
  ctx.font = '600 26px "Hind Siliguri", sans-serif';
  const bonusLine =
    rawKiss > 1000
      ? `১,০০০ টার্গেট ছাড়িয়ে আরও +${extra.toLocaleString('en-US')} টি EXTRA KISS! 🔥`
      : rawKiss === 1000
      ? 'পুরো ১,০০০ KISS সম্পন্ন! বাবাইয়ের আনলিমিটেড রিফিল ফ্রি! ✨'
      : `২০২৭ সালের শুরুতেই গোলু বাবাইকে ${k} টি KISS উপহার দিয়েছে।`;
  drawWrapText(ctx, bonusLine, 0, 174, 650, 38);

  // Bottom editorial date/time block
  ctx.fillStyle = '#a80306';
  ctx.font = '700 28px "Space Mono", monospace';
  ctx.fillText(`${dateLabel}  ·  ${timeLabel}`, 0, 265);
  ctx.font = '600 22px "Hind Siliguri", sans-serif';
  ctx.fillText('ইতি: চিরদিনের তোমার বাবাই', 0, 308);

  ctx.restore();

  // Dramatic diagonal window sunlight shadow over entire poster
  drawDiagonalSunShadow(ctx, W, H, 0.25);

  // Subtle top/bottom label outside tilted card
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,245,245,0.92)';
  ctx.font = '700 30px "Hind Siliguri", sans-serif';
  ctx.fillText('শুভ নববর্ষ ২০২৭ · অফিসিয়াল সার্টিফিকেট', W / 2, 68);
  ctx.font = '600 24px "Space Mono", monospace';
  ctx.fillText('GOLU X BABAI  •  For Life - Until we live  •  LOBU', W / 2, H - 72);
  drawBottomLeftNameRef(ctx, H);
}

/* =====================================================================
   DESIGN #2: Dusty Blue Canvas + Burgundy Envelope + Cream Lace Doily Card
   (Replicating attached image_8bc1493c.png — Wish Lantern, WISH HIDDEN!)
   ===================================================================== */
function renderDesignTwo(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  _opts: CertificateOptions,
  dateLabel: string,
  timeLabel: string,
  hanumanImg: HTMLImageElement | null
) {
  // Slate dusty blue backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#8ba9be');
  bg.addColorStop(1, '#66879e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top & bottom crisp spaced text echoing reference
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 30px "Hind Siliguri", sans-serif';
  ctx.fillText('গোপন ইচ্ছে ফানুস · ২০২৭', W / 2, 74);

  ctx.save();
  ctx.translate(W / 2, H / 2 - 42);
  ctx.scale(1.06, 1.06);

  // Tilted deep burgundy envelope behind the lace card
  ctx.save();
  ctx.translate(-22, -135);
  ctx.rotate(-0.14);
  ctx.shadowColor = 'rgba(20, 30, 40, 0.35)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#6f0612';
  ctx.fillRect(-390, -205, 780, 410);

  // Envelope V-flap shading
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#800a19';
  ctx.beginPath();
  ctx.moveTo(-390, -205);
  ctx.lineTo(390, -205);
  ctx.lineTo(0, 48);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.font = '700 30px "Space Mono", monospace';
  ctx.fillText('GOLU X BABAI', 0, -110);
  ctx.font = 'italic 600 21px "Playfair Display", Georgia, serif';
  ctx.fillStyle = 'rgba(255,240,240,0.88)';
  ctx.fillText('For Life - Until we live  ·  LOBU', 0, -70);
  ctx.restore();

  // Cream scalloped LACE DOILY card in front!
  ctx.save();
  ctx.translate(22, 118);
  ctx.rotate(0.045);

  const lw = 780;
  const lh = 560;
  ctx.shadowColor = 'rgba(15, 25, 35, 0.32)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 14;

  // Draw scalloped lace edge circles all around perimeter
  ctx.fillStyle = '#f8f2e4';
  const step = 36;
  for (let x = -lw / 2; x <= lw / 2; x += step) {
    ctx.beginPath();
    ctx.arc(x, -lh / 2, 22, 0, Math.PI * 2);
    ctx.arc(x, lh / 2, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let y = -lh / 2; y <= lh / 2; y += step) {
    ctx.beginPath();
    ctx.arc(-lw / 2, y, 22, 0, Math.PI * 2);
    ctx.arc(lw / 2, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(-lw / 2, -lh / 2, lw, lh);
  ctx.shadowColor = 'transparent';

  // Delicate eyelet dots around lace frame
  ctx.fillStyle = '#8ba9be';
  for (let x = -lw / 2 + 18; x <= lw / 2 - 18; x += step) {
    ctx.beginPath();
    ctx.arc(x, -lh / 2 - 4, 4.5, 0, Math.PI * 2);
    ctx.arc(x, lh / 2 + 4, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let y = -lh / 2 + 18; y <= lh / 2 - 18; y += step) {
    ctx.beginPath();
    ctx.arc(-lw / 2 - 4, y, 4.5, 0, Math.PI * 2);
    ctx.arc(lw / 2 + 4, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner cream parchment area
  ctx.fillStyle = '#fcf6e8';
  ctx.fillRect(-lw / 2 + 28, -lh / 2 + 28, lw - 56, lh - 56);

  // Baby Hanumanji sticker perched cleanly at top-right corner of the lace card
  // (ONLY on Wish Grant Certificate #2 — never on certificates #1, #3, #4!)
  if (hanumanImg && hanumanImg.naturalWidth > 0 && hanumanImg.naturalHeight > 0) {
    ctx.save();
    const targetH = 195;
    const ratio = hanumanImg.naturalWidth / hanumanImg.naturalHeight;
    const targetW = targetH * ratio;
    ctx.translate(292, -264);
    ctx.rotate(0.08);
    ctx.shadowColor = 'rgba(20, 20, 30, 0.34)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 10;
    ctx.drawImage(hanumanImg, -targetW / 2, -targetH / 2, targetW, targetH);
    ctx.restore();
  } else {
    // Subtle fallback hearts if image fails to load
    ctx.fillStyle = '#8c0d1b';
    drawHeartPath(ctx, 275, -185, 18);
    ctx.fill();
    drawHeartPath(ctx, 315, -155, 14);
    ctx.fill();
    drawHeartPath(ctx, 245, -142, 11);
    ctx.fill();
  }

  // Glowing Sky Lantern Artwork inside certificate
  drawMiniLantern(ctx, -200, -18, 1.48);

  // Text block right of lantern (Explicitly HIDING exact wish text!)
  ctx.textAlign = 'left';
  ctx.fillStyle = '#750816';
  ctx.font = 'italic 700 44px "Playfair Display", Georgia, serif';
  ctx.fillText('Golu X Babai', -52, -138);

  ctx.fillStyle = '#8c0d1b';
  ctx.font = 'italic 600 19px "Playfair Display", Georgia, serif';
  ctx.fillText('For Life - Until we live  ·  LOBU', -52, -108);

  ctx.fillStyle = '#750816';
  ctx.font = '700 32px "Hind Siliguri", sans-serif';
  ctx.fillText('গোপন ইচ্ছেটি মঞ্জুর হয়েছে!', -52, -56);

  ctx.fillStyle = '#5c1824';
  ctx.font = '500 25px "Hind Siliguri", sans-serif';
  ctx.fillText('গোলু একটি বিশেষ গোপন ইচ্ছে', -52, -4);
  ctx.fillText('ফানুসে উড়িয়েছে। গোপনীয়তার জন্য', -52, 34);
  ctx.fillText('আসল ইচ্ছেটি এখানে লুকানো থাকলো।', -52, 72);

  ctx.fillStyle = '#8c0d1b';
  ctx.font = '700 27px "Hind Siliguri", sans-serif';
  ctx.fillText('মঞ্জুরকারী: ভগবান (ছোট্ট বান্দর)', -52, 134);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#6f0612';
  ctx.font = '700 26px "Space Mono", monospace';
  ctx.fillText(`${dateLabel}  •  ${timeLabel}`, 0, 224);

  ctx.restore();
  ctx.restore();

  // Bottom line matching reference poster
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.font = '700 28px "Hind Siliguri", sans-serif';
  ctx.fillText('গোলুর গোপন ইচ্ছেটি সুরক্ষিত ও আশীর্বাদপ্রাপ্ত।', W / 2, H - 140);
  ctx.font = '600 25px "Hind Siliguri", sans-serif';
  ctx.fillText('আশীর্বাদ — ভগবান (ছোট্ট বান্দর)', W / 2, H - 102);
  ctx.font = 'italic 600 23px "Playfair Display", Georgia, serif';
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.fillText('Golu X Babai  ·  For Life - Until we live  ·  LOBU', W / 2, H - 64);
  drawBottomLeftNameRef(ctx, H);
}

/* =====================================================================
   DESIGN #3: Coral-Rose Background + Square Blush Card w/ Heart Tab + Prism Glow
   (Replicating attached image_6c299aea.png — Joint 2027 Promises!)
   ===================================================================== */
function renderDesignThree(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  opts: CertificateOptions,
  dateLabel: string,
  timeLabel: string
) {
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#eb4c52');
  bg.addColorStop(0.55, '#d6373f');
  bg.addColorStop(1, '#bd242c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W / 2, H / 2 + 16);
  ctx.rotate(-0.022);

  const cw = 980;
  const ch = 900;

  ctx.shadowColor = 'rgba(55, 5, 10, 0.35)';
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 24;

  // Soft blush-ivory square card
  ctx.fillStyle = '#f2dede';
  ctx.fillRect(-cw / 2, -ch / 2, cw, ch);

  // Raised circular heart cutout arch centered at top edge
  ctx.beginPath();
  ctx.arc(0, -ch / 2 - 12, 138, Math.PI, 0);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#e03e45';
  drawHeartPath(ctx, 0, -ch / 2 - 82, 86);
  ctx.fill();

  // Four corner little hearts
  [
    [-cw / 2 + 46, -ch / 2 + 46],
    [cw / 2 - 46, -ch / 2 + 46],
    [-cw / 2 + 46, ch / 2 - 64],
    [cw / 2 - 46, ch / 2 - 64],
  ].forEach(([hx, hy]) => {
    drawHeartPath(ctx, hx, hy, 18);
    ctx.fill();
  });

  // Top couple header + small subtitle + date
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d6373f';
  ctx.font = 'italic 700 56px "Playfair Display", Georgia, serif';
  ctx.fillText('Golu X Babai', 0, -270);

  ctx.fillStyle = '#a31820';
  ctx.font = 'italic 600 22px "Playfair Display", Georgia, serif';
  ctx.fillText('For Life - Until we live  ·  LOBU', 0, -230);

  ctx.fillStyle = '#d6373f';
  ctx.font = '600 24px "Space Mono", monospace';
  ctx.fillText(dateLabel, 0, -192);

  // Big warm coral-red editorial title
  ctx.fillStyle = '#e03e45';
  ctx.font = '700 66px "Hind Siliguri", sans-serif';
  ctx.fillText('২০২৭-এর যৌথ', 0, -114);
  ctx.fillText('প্রতিজ্ঞাপত্র', 0, -40);

  const g = opts.grantedPromiseCount ?? 0;
  const total = opts.totalPromiseCount ?? 6;
  ctx.font = '700 32px "Hind Siliguri", sans-serif';
  ctx.fillStyle = '#a31820';
  ctx.fillText(`বাবাই: ৬/৬ মঞ্জুর  •  গোলু: ${g}/${total} মঞ্জুর`, 0, 34);

  // Compact list of promises
  const lines = [
    '• ২০২৭-এ পুরো একটা দিন একসাথে দেখা',
    '• আগামী ৫০-৬০ বছর একসাথে থাকা',
    '• একে অপরকে বিয়ে করার প্রতিজ্ঞা',
    '• ২০২৭-এর গ্রীষ্মে অসাধারণ একটা ডেট',
    '• দুজনেই লক্ষ্যে সফল হবো ও হাত ছাড়বো না',
  ];
  ctx.fillStyle = '#8b1e25';
  ctx.font = '600 30px "Hind Siliguri", sans-serif';
  lines.forEach((l, i) => {
    ctx.fillText(l, 0, 102 + i * 50);
  });

  ctx.fillStyle = '#d6373f';
  ctx.font = '700 30px "Space Mono", monospace';
  ctx.fillText(`TIME: ${timeLabel}`, 0, 398);

  ctx.restore();

  // Warm rainbow prism streaks across corners (matching reference image_6c299aea.png!)
  ctx.save();
  ctx.translate(180, 740);
  ctx.rotate(-0.6);
  const p1 = ctx.createLinearGradient(0, -35, 0, 35);
  p1.addColorStop(0, 'rgba(255,255,255,0)');
  p1.addColorStop(0.3, 'rgba(253,224,71,0.34)');
  p1.addColorStop(0.55, 'rgba(251,146,60,0.3)');
  p1.addColorStop(0.8, 'rgba(147,197,253,0.28)');
  p1.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = p1;
  ctx.fillRect(-300, -35, 600, 70);
  ctx.restore();

  drawDiagonalSunShadow(ctx, W, H, 0.2);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,245,245,0.92)';
  ctx.font = 'italic 600 26px "Playfair Display", Georgia, serif';
  ctx.fillText('Golu X Babai  ·  For Life - Until we live  ·  LOBU', W / 2, H - 68);
  drawBottomLeftNameRef(ctx, H);
}

/* =====================================================================
   DESIGN #4: Vibrant Coral-Red Studio Poster + Tilted Polaroid w/ Plush & Chrome Hearts
   (Replicating attached image_b8697add.png — Final Love Letter Keepsake!)
   ===================================================================== */
function renderDesignFour(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  opts: CertificateOptions,
  dateLabel: string,
  timeLabel: string
) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#ff6a5e');
  bg.addColorStop(0.45, '#f43f48');
  bg.addColorStop(1, '#c81123');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Studio viewfinder corner brackets matching reference image_b8697add.png
  ctx.strokeStyle = 'rgba(70, 5, 10, 0.65)';
  ctx.lineWidth = 4;
  const b = 52;
  const m = 34;
  ctx.beginPath();
  ctx.moveTo(m, m + b); ctx.lineTo(m, m); ctx.lineTo(m + b, m);
  ctx.moveTo(W - m - b, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + b);
  ctx.moveTo(m, H - m - b); ctx.lineTo(m, H - m); ctx.lineTo(m + b, H - m);
  ctx.moveTo(W - m - b, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - b);
  ctx.stroke();

  // Tilted white Polaroid frame
  ctx.save();
  ctx.translate(W / 2, H / 2 - 118);
  ctx.rotate(-0.085);
  ctx.scale(0.98, 0.98);

  const pw = 660;
  const ph = 790;
  ctx.shadowColor = 'rgba(80, 0, 10, 0.42)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 26;
  ctx.fillStyle = '#fff5f2';
  ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
  ctx.shadowColor = 'transparent';

  // Inner photo cutout window showing soft glowing coral plush heart
  const iw = 550;
  const ih = 520;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-iw / 2, -ph / 2 + 54, iw, ih);
  ctx.clip();

  const innerBg = ctx.createRadialGradient(40, -100, 40, 0, -40, 420);
  innerBg.addColorStop(0, '#fff5f5');
  innerBg.addColorStop(0.55, '#fecaca');
  innerBg.addColorStop(1, '#fb7185');
  ctx.fillStyle = innerBg;
  ctx.fillRect(-iw / 2, -ph / 2 + 54, iw, ih);

  // Soft plush giant coral heart inside Polaroid
  const heartGrad = ctx.createRadialGradient(-40, -140, 20, 0, -20, 320);
  heartGrad.addColorStop(0, '#fda4af');
  heartGrad.addColorStop(0.4, '#f43f48');
  heartGrad.addColorStop(1, '#9f1239');
  ctx.fillStyle = heartGrad;
  drawHeartPath(ctx, 20, -145, 225);
  ctx.fill();
  ctx.restore();

  // Handwritten signature line inside Polaroid bottom chin
  ctx.textAlign = 'center';
  ctx.fillStyle = '#be123c';
  ctx.font = 'italic 700 54px "Playfair Display", Georgia, serif';
  ctx.fillText('Golu X Babai', 0, ph / 2 - 138);

  ctx.fillStyle = '#9f1239';
  ctx.font = 'italic 600 21px "Playfair Display", Georgia, serif';
  ctx.fillText('For Life - Until we live  ·  LOBU', 0, ph / 2 - 102);

  if (opts.goluNote) {
    ctx.fillStyle = '#7f1d1d';
    ctx.font = '600 23px "Hind Siliguri", sans-serif';
    drawWrapText(ctx, `“${opts.goluNote.slice(0, 62)}”`, 0, ph / 2 - 58, 560, 30);
  }

  // Glossy floating 3D hearts overlapping the Polaroid edges!
  const drawGlossyHeart = (hx: number, hy: number, s: number, c1: string, c2: string, rot: number) => {
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(80, 0, 10, 0.35)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 12;
    const g = ctx.createRadialGradient(-s * 0.3, -s * 0.25, s * 0.1, 0, 0, s * 1.4);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    drawHeartPath(ctx, 0, -s * 0.45, s);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.32, -s * 0.15, s * 0.22, s * 0.13, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawGlossyHeart(180, -355, 76, '#ffffff', '#fecdd3', 0.18); // Pearl pink
  drawGlossyHeart(305, -210, 66, '#f8fafc', '#94a3b8', 0.25); // Chrome silver
  drawGlossyHeart(-275, -55, 86, '#fdba74', '#ea580c', -0.22); // Coral matte
  drawGlossyHeart(195, 345, 74, '#ffffff', '#e2e8f0', 0.12); // Fluffy pearl bottom

  ctx.restore();

  // Bottom poster typography matching reference layout
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 32px "Space Mono", monospace';
  ctx.fillText(`${dateLabel}  •  ${timeLabel}`, W / 2, H - 216);

  ctx.font = '700 56px "Playfair Display", Georgia, serif';
  ctx.fillText('Golu X Babai · 2027', W / 2, H - 142);

  ctx.fillStyle = 'rgba(255,245,245,0.94)';
  ctx.font = 'italic 600 28px "Playfair Display", Georgia, serif';
  ctx.fillText('For Life - Until we live  ·  LOBU', W / 2, H - 88);
  drawBottomLeftNameRef(ctx, H);
}

export async function generateCertificateDataUrl(
  opts: CertificateOptions
): Promise<string> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const W = 1200;
  // Tighter per-certificate heights so red/accent background frames snugly with minimal wasted space
  const H =
    opts.order === 1
      ? 1100
      : opts.order === 2
      ? 1240
      : opts.order === 3
      ? 1220
      : 1260;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const { dateLabel, timeLabel } = formatExactDateTime(opts.openedAtIso);

  if (opts.order === 1) {
    const kissStickerImg = await loadStickerImage(PANDA_BEAR_KISS_SRC);
    renderDesignOne(ctx, W, H, opts, dateLabel, timeLabel, kissStickerImg);
  } else if (opts.order === 2) {
    const hanumanImg = await loadStickerImage(HANUMAN_STICKER_SRC);
    renderDesignTwo(ctx, W, H, opts, dateLabel, timeLabel, hanumanImg);
  } else if (opts.order === 3) {
    renderDesignThree(ctx, W, H, opts, dateLabel, timeLabel);
  } else {
    renderDesignFour(ctx, W, H, opts, dateLabel, timeLabel);
  }

  return canvas.toDataURL('image/png');
}

export async function downloadCertificatePng(
  opts: CertificateOptions
): Promise<void> {
  const dataUrl = await generateCertificateDataUrl(opts);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `GOLU-2027-Gift-${opts.order}-Certificate.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
