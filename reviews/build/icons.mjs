// Product drawings in the house style: owner's-manual line art. One ink line weight, sheet-white
// bodies, shading by fine parallel hatching (the comb motif) and one zarcão part per drawing.
// Colours and stroke widths come from CSS classes (see .ill in site.css), so the drawings follow
// the light and dark schemes.
// Classes: o body outline, k solid ink, z zarcão spot, s sheet fill, b tinted part, l line,
// f fine line (hatching and detail), zl zarcão line.

// Ground: a baseline plus two fine strokes, the way a draftsman marks the floor.
const G = (a = 36, b = 204, y = 160) => `<path class="l" d="M${a} ${y}H${b}"/><path class="f" d="M${a + 16} ${y + 6}H${b - 16}M${a + 40} ${y + 11}H${b - 40}"/>`;

const spokes = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8 + 0.2;
  return `M${(120 + 13 * Math.cos(a)).toFixed(1)} ${(70 + 13 * Math.sin(a)).toFixed(1)}L${(120 + 55 * Math.cos(a)).toFixed(1)} ${(70 + 55 * Math.sin(a)).toFixed(1)}`;
}).join('');

const A = {
  airfryer: `
  ${G()}
  <path class="o" d="M70 159V62c0-24 15-38 38-38h24c23 0 38 14 38 38v97z"/>
  <path class="f" d="M158 58v97M164 64v91"/>
  <path class="f" d="M106 33h28M110 38h20"/>
  <rect class="k" x="90" y="46" width="56" height="18" rx="2"/>
  <rect class="s" x="96" y="51" width="20" height="8"/>
  <circle class="z" cx="134" cy="55" r="5.5"/>
  <rect class="o" x="80" y="80" width="70" height="66" rx="4"/>
  <path class="k" d="M97 98h36v14a5 5 0 0 1-5 5h-26a5 5 0 0 1-5-5z"/>
  <path class="f" d="M88 136h54"/>`,

  vacuum: `
  ${G(22, 218, 161)}
  <path class="o" d="M32 108v16c0 19 39 34 88 34s88-15 88-34v-16"/>
  <path class="f" d="M168 143v11M177 139v12M186 134v12M194 128v11M201 120v10"/>
  <ellipse class="o" cx="120" cy="108" rx="88" ry="33"/>
  <path class="f" d="M50 121c14 10 39 16 70 16s56-6 70-16"/>
  <path class="o" d="M97 92v9c0 5 10 9 23 9s23-4 23-9v-9"/>
  <ellipse class="z" cx="120" cy="92" rx="23" ry="8.5"/>
  <circle class="k" cx="120" cy="125" r="3.5"/>
  <path class="f" d="M60 150l-17 5M60 150l-7 12M60 150l-19-4"/>`,

  purifier: `
  ${G()}
  <rect class="o" x="76" y="20" width="88" height="139" rx="6"/>
  <path class="k" d="M76 26a6 6 0 0 1 6-6h76a6 6 0 0 1 6 6v16H76z"/>
  <rect class="z" x="88" y="54" width="28" height="11"/>
  <circle class="o" cx="144" cy="59.5" r="7.5"/>
  <path class="l" d="M144 59.5v-6"/>
  <rect class="o" x="94" y="80" width="52" height="68" rx="3"/>
  <path class="f" d="M100 86v56M106 86v56"/>
  <path class="k" d="M110 80h20v11h-6v8h-8v-8h-6z"/>
  <path class="z" d="M120 104c3 4 4.5 6.5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-2 1.5-4.5 4.5-8.5z"/>
  <path class="o" d="M109 122h22l-3 26h-16z"/>
  <path class="f" d="M111 132h18"/>`,

  fan: `
  ${G(48, 192)}
  <path class="k" d="M76 159v-1a6 6 0 0 1 6-6h76a6 6 0 0 1 6 6v1z"/>
  <rect class="o" x="113" y="122" width="14" height="30"/>
  <circle class="o" cx="120" cy="70" r="56"/>
  <path class="b" d="M120 70c-6-20 2-40 16-44 8 9 2 31-16 44z"/>
  <path class="b" d="M120 70c20-5 39 4 42 18-9 8-31 1-42-18z"/>
  <path class="b" d="M120 70c-13 16-34 20-45 11 3-12 24-19 45-11z"/>
  <path class="f" d="${spokes}"/>
  <circle class="f" cx="120" cy="70" r="40"/>
  <circle class="z" cx="120" cy="70" r="11"/>`,

  bottle: `
  ${G(52, 188)}
  <path class="o" d="M92 62c0-9 6-16 15-16h26c9 0 15 7 15 16v87c0 6-4 10-10 10h-36c-6 0-10-4-10-10z"/>
  <path class="f" d="M136 58v52M142 64v46M136 126v28M142 126v24"/>
  <path class="z" d="M92 112h56v11H92z"/>
  <rect class="k" x="99" y="22" width="42" height="24" rx="3"/>
  <path class="l" d="M141 30h9a9 9 0 0 1 9 9v10"/>
  <path class="f" d="M103 72h20v28h-20z"/>`,

  earbuds: `
  ${G(40, 200)}
  <rect class="o" x="64" y="89" width="112" height="70" rx="24"/>
  <path class="l" d="M64 113h112"/>
  <circle class="z" cx="120" cy="136" r="4.5"/>
  <path class="f" d="M158 122v28M164 124v22"/>
  <rect class="o" x="91" y="44" width="11" height="36" rx="5.5"/>
  <circle class="o" cx="96.5" cy="42" r="15"/>
  <ellipse class="k" cx="87" cy="38" rx="5" ry="7.5" transform="rotate(-24 87 38)"/>
  <rect class="o" x="138" y="44" width="11" height="36" rx="5.5"/>
  <circle class="o" cx="143.5" cy="42" r="15"/>
  <ellipse class="k" cx="153" cy="38" rx="5" ry="7.5" transform="rotate(24 153 38)"/>`,

  carseat: `
  ${G(30, 210)}
  <path class="k" d="M58 159l8-22h108l8 22z"/>
  <path class="o" d="M72 137c-8-40-5-77 8-97 6-9 15-12 26-10l14 3c8 2 10 8 9 16l-9 54 44 3c13 1 21 8 21 20v11z"/>
  <path class="l" d="M88 133c-6-32-3-59 6-77 3-6 8-9 15-8l5 1"/>
  <path class="f" d="M146 116v19M153 117v18M160 118v17M167 120v15M174 124v11"/>
  <path class="zl" d="M101 56l8 46M116 60l-7 42"/>
  <rect class="z" x="101" y="100" width="16" height="11"/>`,

  monitor: `
  ${G(26, 222)}
  <path class="k" d="M44 159v-5a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v5z"/>
  <rect class="o" x="64" y="116" width="12" height="34"/>
  <circle class="o" cx="70" cy="88" r="30"/>
  <circle class="k" cx="70" cy="88" r="13"/>
  <circle class="s" cx="65.5" cy="83.5" r="3.5"/>
  <circle class="z" cx="91" cy="66" r="4"/>
  <path class="l" d="M200 60V36"/>
  <rect class="o" x="118" y="60" width="96" height="99" rx="6"/>
  <rect class="o" x="128" y="70" width="76" height="52"/>
  <path class="f" d="M138 112V94M150 112V94M162 112V94M174 112V94M134 94h44M134 112h44"/>
  <path class="z" d="M191 77a9 9 0 1 0 7 14 7 7 0 1 1-7-14z"/>
  <circle class="o" cx="146" cy="141" r="5.5"/><circle class="o" cx="166" cy="141" r="5.5"/><circle class="z" cx="186" cy="141" r="5.5"/>`,

  stroller: `
  ${G(40, 212)}
  <path class="l" d="M190 36l-17 108M162 100l-80 44M98 133l73-6"/>
  <rect class="k" x="181" y="24" width="27" height="12" rx="6" transform="rotate(-20 194.5 30)"/>
  <path class="o" d="M66 92c2 30 20 41 44 41h48c12 0 18-8 18-22V92z"/>
  <path class="o" d="M66 92c0-30 22-50 58-52l10 52z"/>
  <path class="f" d="M124 40L90 92M124 40L74 78M124 40l-12 52"/>
  <path class="z" d="M104 104h36v9h-36z"/>
  <circle class="o" cx="80" cy="146" r="14"/><circle class="k" cx="80" cy="146" r="4"/>
  <circle class="o" cx="172" cy="146" r="14"/><circle class="k" cx="172" cy="146" r="4"/>`,

  backpack: `
  ${G(44, 196)}
  <path class="l" d="M98 40c0-13 9-21 22-21s22 8 22 21"/>
  <rect class="o" x="70" y="38" width="100" height="121" rx="26"/>
  <path class="f" d="M86 72c7-12 20-18 34-18s27 6 34 18"/>
  <rect class="k" x="104" y="76" width="32" height="11" rx="1.5"/>
  <rect class="o" x="84" y="100" width="72" height="46" rx="8"/>
  <path class="l" d="M92 114h56"/>
  <rect class="z" x="114" y="108" width="12" height="12"/>
  <path class="f" d="M161 74v66M166 82v50"/>`,

  box: `
  ${G(34, 206, 163)}
  <path class="o" d="M60 68l60-26 60 26v70l-60 22-60-22z"/>
  <path class="l" d="M60 68l60 26 60-26M120 94v66"/>
  <path class="f" d="M132 96v58M144 91v59M156 86v59M168 81v60"/>
  <path class="z" d="M92 54l60 26v16l-12 5V86L80 59z"/>`,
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
  return `<svg class="ill ${cls}" viewBox="0 0 240 180" ${a11y} focusable="false">${A[k]}</svg>`;
}

// The front-page ornament, the "fio-pente": a comb spine with fine teeth, one of them in zarcão.
// The drawing is 2400 units wide and is cropped (never squeezed) to the page width, so the teeth
// keep the same spacing on a phone and on a wide monitor.
export function heroArt() {
  const W = 2400, step = 9, mark = 6 + step * 22;
  let teeth = '';
  for (let x = 6; x < W; x += step) if (x !== mark) teeth += `M${x} 12V48`;
  return `<svg class="comb" viewBox="0 0 ${W} 54" preserveAspectRatio="xMinYMin slice" aria-hidden="true" focusable="false"><path class="c-s" d="M0 0H${W}V12H0z"/><path class="c-t" d="${teeth}"/><path class="c-z" d="M${mark} 12V48"/></svg>`;
}

// Comb-tooth pattern as a CSS data URI (fine vertical strokes), for print or social images.
export function tilePattern(color) {
  const c = encodeURIComponent(color);
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='36' viewBox='0 0 9 36'%3E%3Cpath d='M4.5 0V34' stroke='${c}' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")`;
}
