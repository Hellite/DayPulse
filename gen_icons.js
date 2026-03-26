const { createCanvas } = require('canvas');
const fs = require('fs');

function generateIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background - dark ink color
  ctx.fillStyle = '#1a1814';
  ctx.beginPath();
  const r = size * 0.22;
  ctx.roundRect(0, 0, size, size, r);
  ctx.fill();

  // Subtle gradient overlay
  const grad = ctx.createRadialGradient(size*0.35, size*0.3, 0, size*0.5, size*0.5, size*0.7);
  grad.addColorStop(0, 'rgba(110,220,196,0.12)');
  grad.addColorStop(1, 'rgba(193,68,14,0.06)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, r);
  ctx.fill();

  // Lightning bolt / pulse icon
  const cx = size / 2;
  const cy = size / 2;
  const s = size * 0.38;

  // Pulse ring
  ctx.strokeStyle = 'rgba(245,240,232,0.12)';
  ctx.lineWidth = size * 0.025;
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.85, 0, Math.PI * 2);
  ctx.stroke();

  // Letter D as stylised mark
  ctx.fillStyle = '#f5f0e8';
  ctx.font = `bold ${size * 0.42}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚡', cx, cy + size * 0.02);

  // Small dot accent
  ctx.fillStyle = '#6edcc4';
  ctx.beginPath();
  ctx.arc(cx + s * 0.6, cy - s * 0.55, size * 0.055, 0, Math.PI * 2);
  ctx.fill();

  return canvas.toBuffer('image/png');
}

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
fs.mkdirSync('icons', { recursive: true });
sizes.forEach(s => {
  const buf = generateIcon(s);
  fs.writeFileSync(`icons/icon-${s}.png`, buf);
  console.log(`Generated icon-${s}.png`);
});
