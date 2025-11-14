const fs = require('fs');
const path = require('path');

// Criar ícones simples com diferentes tamanhos
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconDir = '/home/z/my-project/public/icons';

// Criar SVG simples
const svgContent = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#a855f7;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="#0a0a0a" rx="80"/>
  <circle cx="256" cy="180" r="60" fill="url(#purpleGradient)"/>
  <path d="M256 260 L256 420" stroke="url(#purpleGradient)" stroke-width="8" stroke-linecap="round"/>
  <path d="M200 320 L312 320" stroke="url(#purpleGradient)" stroke-width="8" stroke-linecap="round"/>
  <path d="M180 380 L332 380" stroke="url(#purpleGradient)" stroke-width="8" stroke-linecap="round"/>
  <text x="256" y="470" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="24" font-weight="bold">VN</text>
</svg>
`;

// Salvar SVG
fs.writeFileSync(path.join(iconDir, 'icon.svg'), svgContent);

console.log('Ícones criados com sucesso!');