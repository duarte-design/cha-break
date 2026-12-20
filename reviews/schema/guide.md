# Guide JSON spec (content/guides/<slug>.json)

One file per buying guide. Portuguese (PT-BR). Write `{{marca}}` wherever the site's brand name goes; the build swaps it in.
Honesty rule: nothing here may claim we tested a product at home unless `melissa.tested` is true. Until then the voice is
"analisamos", "os testes de laboratório mostram", "quem comprou relata". Never invent a number: use null and say "não informado".

```jsonc
{
  "slug": "melhor-air-fryer",                 // URL: /melhor-air-fryer/
  "category": "cozinha",                      // cozinha | casa | verao | tecnologia | bebe-e-criancas | ...
  "title": "A melhor air fryer",              // H1, short, Wirecutter style
  "seoTitle": "Melhor air fryer de 2026: 6 modelos comparados",   // <title>, <= 60 chars
  "metaDescription": "...",                   // <= 155 chars
  "dek": "Uma frase que resume a recomendação e para quem ela serve.",
  "published": "2026-12-20",
  "updated": "2026-12-20",
  "status": "analisado",                      // analisado (agregado de avaliações e testes publicados) | testado (Melissa testou)
  "readingMinutes": 8,
  "bottomLine": "2 a 4 frases: o que comprar e por quê. É o resumo que muita gente lê e para.",
  "reviewsAnalyzed": 18450,                   // soma das avaliações de clientes consideradas (null se desconhecido)
  "sourcesCount": 14,                         // quantas fontes distintas foram lidas
  "picks": [
    {
      "id": "mondial-afn-40",                 // kebab-case, único no guia
      "role": "top",                          // top | budget | upgrade | also-great
      "name": "Mondial Family AFN-40",        // nome comercial completo
      "brand": "Mondial",
      "model": "AFN-40-BI",                   // código do modelo, se houver
      "summary": "Uma linha: por que é a escolha.",
      "why": ["parágrafo 1", "parágrafo 2", "parágrafo 3"],   // 2 a 4 parágrafos, concretos, com dados e fontes citadas no texto
      "goodFor": "Para quem é (uma frase).",
      "pros": ["..."],
      "cons": ["..."],                        // "defeitos, mas nada grave"
      "specs": { "Capacidade": "4 L", "Potência": "1500 W", "Voltagem": "127 V ou 220 V", "Garantia": "12 meses" },
      "price": { "min": 349, "max": 429, "asOf": "2026-12-18", "note": "faixa vista em lojas grandes; muda toda semana" },  // ou null
      "consensus": {                          // notas de clientes nas lojas, cada uma com fonte
        "sources": [
          { "name": "Mercado Livre", "rating": 4.8, "count": 9120, "url": "https://...", "asOf": "2026-12-18" },
          { "name": "Magalu", "rating": 4.7, "count": 3010, "url": "https://...", "asOf": "2026-12-18" }
        ]                                     // NUNCA Amazon: nota, volume e preço da Amazon só via API oficial
      },
      "expert": [                             // testes e análises publicadas (laboratório, imprensa)
        { "outlet": "Nome do veículo", "verdict": "Resumo em palavras nossas, sem copiar texto.", "url": "https://...", "score": "8,1/10 ou null" }
        // Proteste e Consumer Reports: só o resumo, score sempre null (uso comercial das notas é vedado)
      ],
      "complaints": ["padrão de reclamação recorrente, em palavras nossas, com a fonte entre parênteses"],
      "reputation": { "source": "Reclame Aqui", "brand": "Mondial", "score": "7,9/10", "label": "Bom", "url": "https://...", "asOf": "2026-12-18" },  // ou null
      "offers": [                             // onde comprar; a build adiciona os códigos de afiliado
        { "store": "amazon", "asin": "B0XXXXXXX", "url": "https://www.amazon.com.br/dp/B0XXXXXXX" },
        { "store": "mercadolivre", "url": "https://www.mercadolivre.com.br/..." },
        { "store": "magalu", "url": "https://www.magazineluiza.com.br/..." }
      ],
      "melissa": { "tested": false }          // depois: { "tested": true, "since": "2027-01-10", "days": 30, "verdict": "...", "photos": [] }
    }
  ],
  "whoFor": ["parágrafo: quem deve comprar, quem não precisa"],
  "howWePicked": ["critério 1 explicado em uma frase", "critério 2", "..."],
  "howWeAnalyzed": ["parágrafo sobre o método: quantas avaliações, quais lojas, quais testes de laboratório, como filtramos avaliações suspeitas"],
  "sections": [                               // seções livres no meio do guia (ex.: "Voltagem: 127 V ou 220 V?")
    { "h": "Título", "body": ["parágrafo", "parágrafo"] }
  ],
  "competition": [                            // "A concorrência": o que ficou de fora e por quê
    { "name": "Philco PFR15PG", "why": "Motivo concreto em uma ou duas frases." }
  ],
  "care": ["dica de uso e manutenção"],       // "Cuidados e manutenção"
  "faq": [ { "q": "Pergunta real que as pessoas buscam?", "a": "Resposta direta em 2 a 4 frases." } ],
  "upcoming": ["o que vem por aí: lançamentos ou testes planejados"],
  "sources": [ { "label": "Proteste: teste de air fryers (2026)", "url": "https://...", "asOf": "2026-12-18" } ],
  "keywords": ["melhor air fryer", "air fryer custo benefício", "..."]
}
```

Rules
- 3 to 5 picks: exactly one `top`; usually one `budget` and one `upgrade`; 0-2 `also-great`.
- Products must be on sale in Brazil now (Dec 2026), with Brazilian voltage options where relevant.
- Quote nothing verbatim from other publications (summaries in our own words; short quotes of customers are fine if marked as such).
- No em dashes. Warm, direct, practical PT-BR. "Você", not "o consumidor".
