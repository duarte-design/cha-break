// Hand-drawn SVG product illustrations, one per product type. Colours come from CSS classes
// (see .ill in site.css) so they follow light and dark themes.
// Classes: ig ground shadow, ia body, is shadow plane, ih highlight, ic cobalt, icd deep cobalt,
// iy ipê yellow, ik ink, iw glass.

const A = {
  airfryer: `
  <ellipse class="ig" cx="118" cy="163" rx="82" ry="9"/>
  <path class="ia" d="M64 60c0-22 16-36 40-36h32c24 0 40 14 40 36v84c0 10-6 16-16 16H80c-10 0-16-6-16-16z"/>
  <path class="is" d="M150 26c16 4 26 16 26 34v84c0 10-6 16-16 16h-8z"/>
  <path class="ih" d="M74 64c0-16 10-28 28-30" fill="none" stroke-width="5" stroke-linecap="round"/>
  <g class="sk" stroke-width="3" stroke-linecap="round" opacity=".35"><path d="M100 34h40M104 42h32"/></g>
  <rect class="ik" x="88" y="52" width="64" height="20" rx="8"/>
  <circle class="iy" cx="100" cy="62" r="4"/><rect class="iw" x="110" y="58" width="16" height="8" rx="2"/><circle class="ic" cx="140" cy="62" r="5"/>
  <rect class="is" x="70" y="86" width="100" height="66" rx="14"/>
  <rect class="ia" x="74" y="90" width="92" height="58" rx="12"/>
  <path class="ik" d="M98 108h44c6 0 10 4 10 10v2c0 5-4 8-9 8H97c-5 0-9-3-9-8v-2c0-6 4-10 10-10z"/>
  <rect class="ic" x="100" y="114" width="40" height="5" rx="2.5"/>
  <path class="ih" d="M80 98h40" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,

  vacuum: `
  <ellipse class="ig" cx="120" cy="152" rx="96" ry="15"/>
  <ellipse class="ik" cx="120" cy="128" rx="88" ry="30"/>
  <ellipse class="ia" cx="120" cy="114" rx="88" ry="30"/>
  <path class="is" d="M168 90c14 6 22 14 22 24 0 14-20 26-48 30 20-8 30-18 30-30 0-9-1-17-4-24z"/>
  <ellipse class="ih" cx="96" cy="106" rx="40" ry="10"/>
  <ellipse class="ic" cx="120" cy="102" rx="22" ry="9"/>
  <ellipse class="icd" cx="120" cy="98" rx="15" ry="5"/>
  <path d="M40 122c22 22 58 30 80 30s58-8 80-30" fill="none" class="sc" stroke-width="6" stroke-linecap="round"/>
  <circle class="iy" cx="98" cy="126" r="4"/><circle class="iy" cx="142" cy="126" r="4"/>
  <g class="sy" stroke-width="3" stroke-linecap="round"><path d="M52 146l-18 6M52 146l-14-12M52 146l-2 16M52 146l12 10"/></g>`,

  purifier: `
  <ellipse class="ig" cx="118" cy="163" rx="70" ry="8"/>
  <rect class="ia" x="72" y="20" width="84" height="136" rx="18"/>
  <path class="is" d="M134 21c13 2 22 10 22 22v92c0 12-9 20-22 21z"/>
  <rect class="ic" x="72" y="20" width="84" height="26" rx="13"/>
  <rect class="icd" x="72" y="36" width="84" height="10"/>
  <rect class="iy" x="86" y="58" width="28" height="12" rx="3"/>
  <circle class="ic" cx="134" cy="64" r="6"/>
  <rect class="ik" x="98" y="88" width="34" height="14" rx="5"/>
  <rect class="ik" x="108" y="100" width="10" height="12" rx="2"/>
  <path class="ic" d="M113 116c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z"/>
  <path class="iw" d="M96 130h34l-4 30h-26z"/>
  <path class="ic" d="M98 144h30l-2 16h-26z" opacity=".55"/>`,

  fan: `
  <ellipse class="ig" cx="120" cy="166" rx="58" ry="7"/>
  <ellipse class="ik" cx="120" cy="158" rx="46" ry="10"/>
  <ellipse class="is" cx="120" cy="154" rx="46" ry="10"/>
  <rect class="is" x="113" y="98" width="14" height="58" rx="4"/>
  <rect class="ih" x="115" y="100" width="3" height="52" rx="1.5"/>
  <circle class="ia" cx="120" cy="70" r="58"/>
  <g fill="none" class="sc" stroke-width="2"><circle cx="120" cy="70" r="58" stroke-width="5"/><circle cx="120" cy="70" r="42" opacity=".35"/><circle cx="120" cy="70" r="26" opacity=".35"/></g>
  <g class="ic"><path d="M120 70c-4-20 4-40 18-42 8 8 0 30-18 42z"/><path d="M120 70c20-6 40 2 42 16-8 8-30 2-42-16z" transform="rotate(10 120 70)"/><path d="M120 70c-14 16-36 20-46 10 2-12 24-18 46-10z"/></g>
  <circle class="iy" cx="120" cy="70" r="10"/><circle class="ik" cx="120" cy="70" r="3"/>
  <g class="sc" stroke-width="1.5" opacity=".3">${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<path d="M${(120 + 12 * Math.cos(a)).toFixed(1)} ${(70 + 12 * Math.sin(a)).toFixed(1)}L${(120 + 56 * Math.cos(a)).toFixed(1)} ${(70 + 56 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>`,

  bottle: `
  <ellipse class="ig" cx="118" cy="164" rx="44" ry="7"/>
  <rect class="ic" x="90" y="44" width="58" height="116" rx="16"/>
  <path class="icd" d="M130 45c10 2 18 9 18 20v80c0 9-7 15-18 15z"/>
  <rect class="ih" x="97" y="56" width="6" height="88" rx="3" opacity=".5"/>
  <rect class="ik" x="94" y="20" width="50" height="30" rx="8"/>
  <path d="M142 28h12a10 10 0 0 1 10 10v10a10 10 0 0 1-10 10h-8" fill="none" class="sk" stroke-width="7" stroke-linecap="round"/>
  <rect class="iy" x="90" y="118" width="58" height="9"/>
  <circle class="ia" cx="119" cy="88" r="10"/><path d="M114 88l4 4 7-8" fill="none" class="sc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,

  earbuds: `
  <ellipse class="ig" cx="120" cy="158" rx="74" ry="9"/>
  <path class="is" d="M74 96c0-30 20-46 46-46s46 16 46 46z"/>
  <path class="ih" d="M86 84c2-14 14-24 30-26" fill="none" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  <rect class="ia" x="70" y="90" width="100" height="64" rx="30"/>
  <path class="is" d="M146 91c14 4 24 16 24 31v2c0 16-10 27-24 30z"/>
  <path d="M74 104h92" class="sk" stroke-width="2" opacity=".25"/>
  <circle class="iy" cx="120" cy="134" r="3.5"/>
  <g><rect class="ia" x="96" y="76" width="10" height="26" rx="5"/><circle class="ia" cx="101" cy="78" r="13"/><ellipse class="ik" cx="96" cy="74" rx="5" ry="6"/></g>
  <g><rect class="ia" x="134" y="76" width="10" height="26" rx="5"/><circle class="ia" cx="139" cy="78" r="13"/><ellipse class="ik" cx="144" cy="74" rx="5" ry="6"/></g>`,

  carseat: `
  <ellipse class="ig" cx="120" cy="163" rx="84" ry="9"/>
  <path class="ik" d="M54 154h132l-10-24H66z"/>
  <path class="ic" d="M70 132c-8-40-4-76 10-96 6-9 16-12 28-10l14 3c8 2 10 8 9 16l-9 56 46 3c14 1 22 8 22 20v8z"/>
  <path class="icd" d="M150 102c14 1 22 8 22 20v10h-26z"/>
  <path class="ia" d="M82 126c-6-34-2-62 8-78 4-6 10-8 18-7l6 1c4 1 5 4 4 8l-10 60 40 4c8 1 12 5 12 12z"/>
  <g class="sy" stroke-width="5" stroke-linecap="round" fill="none"><path d="M98 54l10 50"/><path d="M114 58l-6 46"/></g>
  <rect class="iy" x="100" y="100" width="16" height="10" rx="3"/>
  <path class="ih" d="M80 44c4-8 10-12 18-13" fill="none" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,

  monitor: `
  <ellipse class="ig" cx="120" cy="160" rx="96" ry="9"/>
  <ellipse class="ik" cx="72" cy="152" rx="26" ry="7"/>
  <rect class="is" x="66" y="112" width="12" height="40" rx="4"/>
  <circle class="ia" cx="72" cy="90" r="30"/>
  <path class="is" d="M88 65a30 30 0 0 1 0 50c6-8 8-16 8-25s-2-17-8-25z"/>
  <circle class="ik" cx="72" cy="90" r="13"/><circle class="ic" cx="72" cy="90" r="6"/><circle class="ih" cx="69" cy="87" r="2"/>
  <circle class="iy" cx="92" cy="70" r="3"/>
  <rect class="ik" x="116" y="62" width="100" height="88" rx="12"/>
  <rect class="iw" x="124" y="70" width="84" height="58" rx="6"/>
  <path class="iy" d="M186 78a10 10 0 1 0 8 16 8 8 0 1 1-8-16z"/>
  <g class="sc" stroke-width="2.5" stroke-linecap="round"><path d="M134 120v-20M146 120v-20M158 120v-20M170 120v-20"/><path d="M130 100h44" /></g>
  <circle class="ia" cx="152" cy="140" r="4"/><circle class="ia" cx="168" cy="140" r="4"/><circle class="iy" cx="184" cy="140" r="4"/>`,

  stroller: `
  <ellipse class="ig" cx="122" cy="165" rx="90" ry="8"/>
  <g fill="none" class="sk" stroke-width="6" stroke-linecap="round"><path d="M188 34l-18 118"/><path d="M160 98l-84 54"/><path d="M96 132l74-6"/></g>
  <rect class="ik" x="180" y="26" width="26" height="12" rx="6" transform="rotate(-20 193 32)"/>
  <path class="ic" d="M66 92c2 34 22 42 46 42h46c12 0 18-8 18-22V92z"/>
  <path class="icd" d="M160 92h16v20c0 14-6 22-18 22h-8c10-4 10-14 10-22z"/>
  <path class="icd" d="M66 92c0-30 22-50 58-52l10 52z"/>
  <path class="ih" d="M76 80c4-18 18-30 40-32" fill="none" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  <g class="sc" stroke-width="2" opacity=".5" fill="none"><path d="M124 40l-36 52"/><path d="M124 40l-52 40"/></g>
  <rect class="iy" x="104" y="104" width="34" height="6" rx="3"/>
  <circle class="ik" cx="80" cy="150" r="15"/><circle class="ia" cx="80" cy="150" r="5"/>
  <circle class="ik" cx="170" cy="150" r="15"/><circle class="ia" cx="170" cy="150" r="5"/>`,

  backpack: `
  <ellipse class="ig" cx="120" cy="164" rx="66" ry="8"/>
  <path d="M96 40c0-14 10-22 24-22s24 8 24 22" fill="none" class="sk" stroke-width="7" stroke-linecap="round"/>
  <rect class="ic" x="70" y="36" width="100" height="124" rx="30"/>
  <path class="icd" d="M146 38c14 4 24 16 24 30v62c0 16-10 28-24 30z"/>
  <path class="ih" d="M80 70c0-14 8-24 20-28" fill="none" stroke-width="5" stroke-linecap="round" opacity=".5"/>
  <rect class="iy" x="84" y="98" width="72" height="50" rx="14"/>
  <path d="M90 112h60" class="sk" stroke-width="2.5" opacity=".5"/>
  <rect class="ik" x="114" y="106" width="12" height="10" rx="3"/>
  <rect class="ia" x="96" y="56" width="48" height="26" rx="10" opacity=".9"/>`,

  box: `
  <ellipse class="ig" cx="120" cy="160" rx="80" ry="9"/>
  <path class="ia" d="M60 66l60-26 60 26v74l-60 22-60-22z"/>
  <path class="is" d="M120 92l60-26v74l-60 22z"/>
  <path class="ih" d="M60 66l60 26 60-26-60-26z"/>
  <path class="iy" d="M90 53l60 26v18l-12 5V84L78 58z"/>`,
};

const ALIASES = {
  cozinha: 'airfryer', casa: 'vacuum', verao: 'fan', tecnologia: 'earbuds', 'bebe-e-criancas': 'carseat', 'volta-as-aulas': 'backpack',
  'melhor-mochila-escolar': 'backpack', 'melhor-lancheira-termica': 'backpack', 'melhor-garrafa-termica-infantil': 'bottle', 'melhor-caixa-termica': 'box',
  'melhor-air-fryer': 'airfryer', 'melhor-aspirador-robo': 'vacuum', 'melhor-purificador-de-agua': 'purifier',
  'melhor-ventilador': 'fan', 'melhor-garrafa-termica': 'bottle', 'melhor-fone-bluetooth': 'earbuds',
  'melhor-cadeirinha-de-carro': 'carseat', 'melhor-baba-eletronica': 'monitor', 'melhor-carrinho-de-bebe': 'stroller',
};

export function artKey(key, fallback) {
  if (A[key]) return key;
  if (ALIASES[key]) return ALIASES[key];
  for (const [k, v] of Object.entries(ALIASES)) if (key && key.includes(k.replace('melhor-', ''))) return v;
  return ALIASES[fallback] || A[fallback] ? (ALIASES[fallback] || fallback) : 'box';
}

export function art(key, { label = '', cls = '' } = {}) {
  const k = A[key] ? key : 'box';
  const a11y = label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
  return `<svg class="ill ${cls}" viewBox="0 0 240 180" ${a11y}>${A[k]}</svg>`;
}

// The home page picture: a testing bench with products, a checklist and the seal.
export function heroArt(brand) {
  const g = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${A[k]}</g>`;
  return `<svg class="ill hero-ill" viewBox="0 0 600 420" role="img" aria-label="Bancada de testes com air fryer, garrafa térmica, fone de ouvido, babá eletrônica e uma prancheta com itens marcados">
  <rect class="iwall" x="0" y="0" width="600" height="330" rx="28"/>
  <g class="sc" opacity=".14" fill="none" stroke-width="2">${Array.from({ length: 6 }, (_, i) => `<path d="M${40 + i * 92} 20v300"/>`).join('')}${Array.from({ length: 4 }, (_, i) => `<path d="M20 ${40 + i * 88}h560"/>`).join('')}</g>
  <rect class="itop" x="10" y="322" width="580" height="22" rx="8"/>
  <rect class="iside" x="10" y="340" width="580" height="16" rx="4"/>
  <rect class="iside" x="44" y="352" width="18" height="60" rx="4"/><rect class="iside" x="538" y="352" width="18" height="60" rx="4"/>
  ${g('airfryer', 40, 150, 1.1)}
  ${g('bottle', 230, 158, 1.0)}
  ${g('monitor', 330, 186, 1.05)}
  ${g('earbuds', 220, 248, 0.55)}
  <g transform="translate(430 40) rotate(6)">
    <rect class="ik" x="0" y="0" width="128" height="160" rx="10"/>
    <rect class="ia" x="8" y="14" width="112" height="140" rx="6"/>
    <rect class="is" x="40" y="-8" width="48" height="18" rx="6"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M20 ${42 + i * 28}l6 6 12-12" fill="none" class="${i < 3 ? 'sc' : 'sk'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${i < 3 ? '' : 'opacity=".25"'}/><rect class="is" x="46" y="${36 + i * 28}" width="${60 - i * 6}" height="8" rx="4"/>`).join('')}
  </g>
  <g transform="translate(470 250) rotate(-12)">
    <circle class="iy" r="50"/>
    <circle r="40" fill="none" class="sk" stroke-width="2" stroke-dasharray="3 5" opacity=".7"/>
    <path d="M-18 0l12 12 24-26" fill="none" class="sk" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  </svg>`;
}

// Tile motif (azulejo) used as a background pattern, returned as a CSS data URI.
export function tilePattern(color) {
  const c = encodeURIComponent(color);
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cg fill='none' stroke='${c}' stroke-width='1.4'%3E%3Cpath d='M28 6c6 8 6 14 0 22-6-8-6-14 0-22zM28 50c-6-8-6-14 0-22 6 8 6 14 0 22zM6 28c8-6 14-6 22 0-8 6-14 6-22 0zM50 28c-8 6-14 6-22 0 8-6 14-6 22 0z'/%3E%3Ccircle cx='28' cy='28' r='3'/%3E%3Cpath d='M0 0h56v56H0z' opacity='.5'/%3E%3C/g%3E%3C/svg%3E")`;
}
