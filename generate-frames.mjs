import fs from 'fs';
import path from 'path';
import { createCanvas } from 'canvas';

const targetDir = path.join(process.cwd(), 'public', 'orange-juice');

// Ensure directory exists
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const totalFrames = 240;
const width = 1080;
const height = 1080;
const canvas = createCanvas(width, height);
const ctx = canvas.getContext('2d');

console.log(`Generating ${totalFrames} placeholder frames...`);

for (let i = 1; i <= totalFrames; i++) {
  const paddedIndex = i.toString().padStart(3, '0');
  const filename = `ezgif-frame-${paddedIndex}.jpg`;
  const filePath = path.join(targetDir, filename);

  // Clear canvas
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, width, height);

  // Draw expanding circle based on progress
  const progress = i / totalFrames;
  ctx.fillStyle = '#ff6a00';
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, 100 + (progress * 300), 0, Math.PI * 2);
  ctx.fill();

  // Draw text
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.font = 'bold 60px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Frame ${paddedIndex}`, width / 2, height / 2 + 400);

  // Save to file
  const buffer = canvas.toBuffer('image/jpeg', { quality: 0.8 });
  fs.writeFileSync(filePath, buffer);
  
  if (i % 50 === 0) console.log(`Generated ${i} frames...`);
}

console.log('Done! 240 frames generated in public/orange-juice/');
