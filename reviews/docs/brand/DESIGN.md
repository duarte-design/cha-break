# Pente Fino: brand book and design system

Source of truth for how the publication looks and sounds. Tokens live in `assets/site.css`, drawings in `build/icons.mjs`, the logo in `build/render.mjs`.

## 1. Brand idea

"Passar o pente fino" means going over something with a fine-tooth comb. The publication is the comb: it goes over a product category strand by strand and keeps only what holds up.

- **Positioning line:** Antes da compra, o pente fino.
- **Alternates:** Lemos muito. Indicamos pouco. / Conferido fio a fio. / Para que nenhum detalhe passe batido.

## 2. Brand story (for the Sobre page, pt-BR)

> Comprar bem no Brasil dá trabalho. O mesmo produto aparece com dez nomes, as notas das lojas misturam opinião sobre o produto com reclamação de entrega, e muita lista de "melhores" é escrita por quem nunca conferiu nada. O Pente Fino existe para fazer essa conferência no lugar do leitor.
>
> Passar o pente fino é examinar fio a fio. É o que fazemos em cada categoria: lemos avaliações de clientes, testes publicados por laboratórios e pela imprensa especializada e o histórico de reclamações das marcas. Só então indicamos poucos produtos, com os defeitos à vista. Cada guia cita as fontes, traz a data da última revisão e diz com clareza se o produto foi analisado ou testado na prática. Nenhuma marca paga para aparecer. Quando erramos, corrigimos e registramos.

No founding year, staff, lab, award or history is claimed. "Established" comes from tone, rigor and consistency.

## 3. Brand character: o Conferente

In a Brazilian warehouse the *conferente* checks the cargo against the invoice before anyone signs. That is the personality: meticulous, calm, dry-witted, unimpressed by packaging. Carries a comb, a checklist and a stamp. Never shouts, gushes or guesses.

**Voice rules**

1. Institutional "nós" or "a redação". No "eu", no named people, no family or city.
2. Every claim carries a number, a unit, a source or a date.
3. The defect is stated in the same breath as the praise.
4. No exclamation marks, emoji, em dashes or unsourced superlatives.
5. Dry humor once per page at most, never at the reader's expense.
6. House verbs: conferir, medir, cruzar, registrar, indicar.

| Do | Don't |
|---|---|
| Serve bem duas ou três pessoas. Para quatro, o cesto fica pequeno. | Perfeita para toda a família! |
| Ainda sem teste prático. Quando houver, o carimbo muda. | Testado e aprovado! |
| Nenhuma oferta que valha a pena hoje. Melhor esperar. | Corra, ofertas imperdíveis! |
| Nota 4,8 em 11.571 avaliações, vistas em 20/12/2026. | Os clientes amam. |

**Recurring elements (fixed names)**

| Element | Name |
|---|---|
| Pick labels | **Indicações**: Indicação principal, Indicação econômica, Um degrau acima, Boa alternativa. Gender-neutral, so they fit "a air fryer" and "o ventilador". Short forms: Principal, Econômica, Degrau acima, Alternativa |
| Verification stamp | **Carimbo**, two honest states only: `Analisado` (ink, "sem teste prático") and `Testado` (zarcão, "na bancada") |
| Test bench | **Bancada** |
| Corrections log | **Livro de registro** |
| Picks table on a guide | **Quadro de indicações** |
| Featured guide on the home page | **Ficha de conferência** |
| Method steps | **Passadas** (primeira, segunda, terceira) |
| Ornament | **Fio-pente** |

## 4. Visual system

**Concept: two inks on continuous-form paper.** Every page is an inspection report: pale green-bar paper (formulário contínuo), black ink and one spot color, **zarcão**, the red-lead primer sold in every Brazilian hardware store and the color of a "CONFERIDO" stamp. This avoids the blue-and-yellow startup pairing, and also the cream paper with terracotta accent common on generated sites: the paper is cool and greenish, and the red is used as flat ink, never as a tint or gradient.

### Color tokens (WCAG ratios computed; AA text needs 4.5:1)

| Token | Role | Light | Dark | Contrast, light / dark |
|---|---|---|---|---|
| `--paper` | Page | `#F1F3EC` | `#0E1311` | |
| `--sheet` | Fields, fichas | `#FBFCF8` | `#151B18` | |
| `--bar` | Green-bar rows, figure plates | `#DCE7D8` | `#1B2620` | |
| `--bar2` | Deeper bar, quiet tag | `#C6D6C2` | `#26352C` | |
| `--ink` | Text, rules, borders | `#131816` | `#E9EEE7` | paper 16.05 / 15.94, sheet 17.42 / 14.85, bar 14.07 / 13.27, bar2 11.79 / 10.96 |
| `--ink2` | Secondary text, placeholders | `#47514B` | `#A8B4AB` | paper 7.37 / 8.73, sheet 8.00 / 8.14, bar 6.47 / 7.27 |
| `--hair` | Decorative hairlines only | `#A9B6A8` | `#3A4A41` | never text or control borders |
| `--z` | Zarcão: buy buttons, top tag, big numerals | `#C2381A` | `#FF7B54` | paper 4.84 / 7.33, sheet 5.26 / 6.83 |
| `--on-z` | Text on zarcão | `#FFFFFF` | `#1A0B05` | 5.42 / 7.51 |
| `--zt` | Zarcão as small text, hover | `#A93014` | `#FF8A66` | paper 6.02 / 8.11, sheet 6.53 / 7.55, bar 5.28 / 6.75 |
| `--ok` | Pros, tested marks | `#1B5E42` | `#7FD1A5` | paper 6.89 / 10.33 |
| `--warn` | Cons, complaints | `#8A4A00` | `#F0B56A` | paper 6.13 / 10.29 |
| `--foot` | Footer ground | `#131816` | `#1B2620` | `--foot-ink` `#E9EEE7` 15.26 / 13.27, `--foot-ink2` `#B4C0B6` 9.54 / 8.30 |

Focus is a two-tone ring (3px paper inside, 3px ink outside): one of the two always clears 3:1 on any surface, in both schemes. An automated pass over 3,648 text runs (7 pages, 2 widths, 2 schemes) found none below AA.

### Typography (Google Fonts, all with latin-ext and full Portuguese diacritics)

| Role | Family | Weights | Why |
|---|---|---|---|
| Display | **Besley** (a Clarendon, variable 400 to 900, italic) | 500 italic, 700, 800, 900 | Clarendons belong to stamps, labels and dictionaries: print authority without the soft "editorial serif" |
| Text | **Chivo** (variable 100 to 900, italic) | 400, 700 | A newspaper grotesque from Omnibus-Type, Buenos Aires. Sturdy at 17px, plain zeros for prices and model numbers |
| Labels and data | **Sofia Sans Condensed** (variable 1 to 1000) | 600, 700, 800 | Reads like label printing, not like a monospace eyebrow |

Scale: 13, 15, 17 (body, line height 1.6), 20, 25, 33, 52, 84, 100 px. Measure 68 characters. Labels are uppercase with 0.07em tracking. Table numerals are tabular.

### Logo

Symbol: a pocket comb seen flat, coarse teeth in ink and fine teeth in zarcão. The fine side is the brand. Wordmark: heavy "Pente", light italic "Fino". Never a checkmark in a circle.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 40" role="img" aria-label="Pente Fino">
  <path fill="#131816" d="M0 3a3 3 0 0 1 3-3h48a3 3 0 0 1 3 3v8H0zM0 11h5v29H0zM8.5 11h4v27h-4zM16 11h4v27h-4zM23.5 11h4v27h-4zM51 11h3v29h-3z"/>
  <path fill="#C2381A" d="M31 11h1.6v27H31zM34.3 11h1.6v27h-1.6zM37.6 11h1.6v27h-1.6zM40.9 11h1.6v27h-1.6zM44.2 11h1.6v27h-1.6zM47.5 11h1.6v27h-1.6z"/>
  <text x="68" y="31" font-family="Besley, Georgia, serif" font-size="30" fill="#131816" letter-spacing="-.7"><tspan font-weight="900">Pente</tspan><tspan font-weight="500" font-style="italic" dx="7">Fino</tspan></text>
</svg>
```

### Layout language

- **Rules, not boxes.** A 3px ink rule opens a section, a 1px ink rule divides, a hairline separates rows. No shadows, gradients or rounded corners.
- **Marginal headings.** The section title sits in a left column (3 of 12) and the content in the right (9 of 12). Sections carry condensed zarcão numerals.
- **Masthead.** Logo row scrolls away; the section bar in condensed caps stays stuck. The home page opens with a dateline of real facts, not counters.
- **Tags, not pills.** Rectangular labels with one clipped corner: zarcão, ink, gray-green, pale green.
- **Carimbo.** Double-ruled stamp, rotated 4 degrees, text only.
- **Green-bar tables.** Zebra rows in `--bar`, condensed caps header between a thick and a thin rule.
- **Fichas and print-outs.** Bordered forms with ruled rows and tractor-feed holes.
- **Fio-pente.** The only ornament: comb teeth under the front page, and the footer's top edge.
- Spacing 4, 8, 12, 16, 24, 32, 48, 72, 96. Content width 1200px. Buttons are 48px rectangles: zarcão (buy), outlined ink (secondary), underlined text (quiet). Links are ink with a zarcão underline.

### Illustration

Owner's-manual line drawings: one ink line weight, sheet-white bodies, shading by fine parallel hatching (the comb again) and exactly one zarcão part per drawing (dial, strap, zipper). No gradients, highlights or soft shadows. Drawings sit on a green-bar plate.

## 5. Notes

No other websites were surveyed for this direction. It comes from Brazilian office and hardware-store print, and shares nothing with other review publications' trade dress.
