# Pente Fino: manual da Melissa (v1)

20/12/2026. Baseado nas pesquisas 01 a 07 em `docs/research/`.

## O que é e o que você faz

1. O Pente Fino é um guia de compras independente para casa e família.
2. Os agentes de IA pesquisam, escrevem e atualizam os guias sozinhos, em dias fixos.
3. Você testa em casa o que der, com método e fotos.
4. Você aprova os guias delicados e cola as ofertas no WhatsApp.
5. O site ganha comissão quando leitores compram pelos links. Isso nunca decide a recomendação.

## Configuração única

**Programas de afiliados (nesta ordem, com seu CPF)**

- [ ] 1. Mercado Livre Afiliados
- [ ] 2. Amazon Associados. Você precisa de 3 vendas qualificadas em 180 dias. Compras suas e da família não contam.
- [ ] 3. Shopee Afiliados
- [ ] 4. Na semana seguinte: Awin (depois peça Kabum, Casas Bahia e Fast Shop) e Parceiro Magalu
- [ ] Em cada painel, declare o site, o canal do WhatsApp, o Telegram e o Instagram. A Amazon exige.
- [ ] Tire print da tabela oficial de comissões e dos termos de cada programa. Guarde.

**Códigos em `reviews/site.config.json`**

- [ ] Amazon: cole seu código de associada em `affiliates.amazon.params.tag`
- [ ] Magalu: cole o nome da sua loja em `affiliates.magalu.magazineVoce`
- [ ] Mercado Livre e Shopee entregam links prontos, não um código. Deixe em branco e peça ajuda.
- [ ] Troque `contato@exemplo.com.br` e `https://example.com` quando o domínio existir

**Secrets do GitHub** (Settings > Secrets and variables > Actions > New repository secret)

- [ ] `ANTHROPIC_API_KEY`: a chave da API. Sem ela os agentes não rodam. Crédito mínimo de US$ 5. Defina um limite mensal de gasto.
- [ ] `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`: sem eles o site não vai ao ar.

**Canais**

- [ ] Crie o canal do WhatsApp. Cole o link em `social.whatsappChannel`.
- [ ] Telegram (opcional): crie um bot no @BotFather, crie o canal e ponha o bot como administrador. Salve `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` como secrets. Aí as ofertas saem sozinhas por lá.

**Permissão**

- [ ] Em Settings > Actions > General, marque "Allow GitHub Actions to create and approve pull requests". Sem isso, os guias de categorias delicadas não chegam para você aprovar.

## Sua semana em cerca de 4 horas

| Dia | O quê | Tempo |
|---|---|---|
| Segunda | Ler o "Relatório da semana" no GitHub. Colar no WhatsApp os posts de ofertas da pasta `content/posts`. | 10 a 15 min |
| Terça | Testes que já são rotina: jantar na air fryer, garrafa da escola. Grave notas de voz. | 45 a 60 min |
| Quinta | Medições com a casa em silêncio, depois que as crianças dormem: ruído, consumo, luz do visor. | 45 min |
| Sábado | Filmagem com luz da manhã: comparações lado a lado, testes com as crianças (mãos, costas), fotos principais. | 90 a 120 min |
| Domingo | Preencher o formulário "Teste da Melissa" e subir as fotos. | 20 a 30 min |
| Todo dia | Nota de voz de 30 segundos quando algo acontecer. | 2 a 5 min |

Total: 3,5 a 4,5 horas. Teste uma categoria por vez, por 2 a 3 semanas.

## Como registrar um teste

No GitHub: Issues > New issue > **Teste da Melissa**.

| Campo | O que escrever |
|---|---|
| Guia | O endereço do guia. Ex.: `melhor-air-fryer` |
| Produto | Marca e modelo, igual ao guia |
| Em uso desde | Data. Ex.: 2027-01-10 |
| Dias de uso, Nota de 0 a 10 | Números simples |
| Medições | Uma por linha. Ex.: "Ruído a 1 m: 58 dB" |
| O que achei | Com as suas palavras: o que surpreendeu, o que irritou, para quem serve |
| Fotos | Arraste até 8 fotos |
| Como o produto chegou | Comprei, emprestado ou enviado por marca, emprestado por amiga |

Regras das fotos:

- Sem rosto das crianças. Só mãos, pés, costas ou a boneca.
- Sem uniforme, fachada, placa de carro ou vista da janela.
- A localização da foto é apagada automaticamente.

O agente atualiza o guia e fecha o pedido com um comentário.

## Como pedir um guia novo

Issues > New issue > **Novo guia**. Preencha o produto, a categoria e a prioridade ("Próximo da fila" ou "Normal"). A ideia de teste é opcional. Os agentes escrevem nas terças e sextas.

## Os três primeiros testes

Regras que valem para os três: mesmos ingredientes e mesma distância sempre, três rodadas e fica o valor do meio, números separados de opinião.

**Air fryer** (cerca de 3 h por aparelho, em 4 jantares)

1. Confira selo do Inmetro e voltagem. Meça a capacidade real: encha a cesta com arroz cru até a marca MAX e passe para a jarra.
2. Mapa da torrada: forre a cesta com pão de forma, 4 min a 180 °C, foto de cima.
3. Batata congelada, 3 dias, mesma marca. Separe 20 batatas em douradas, pálidas e queimadas.
4. Pão de queijo: conte quantos cabem.
5. Frango: pronto quando o termômetro marcar 74 °C ou mais na parte grossa.
6. Durante o uso: consumo na tomada medidora, ruído a 1 m, calor por fora.
7. Limpeza cronometrada.

Não diga "mais saudável".

**Ventilador** (cerca de 2 h, mais 2 a 3 noites)

1. Montagem cronometrada.
2. Alcance do vento: tira de papel de seda num palito. Recue de 50 em 50 cm.
3. Ruído em cada velocidade, e na mais baixa à distância do travesseiro.
4. Consumo por velocidade e numa noite de 8 horas.
5. O visor apaga? Lembra o ajuste depois de 10 s fora da tomada?
6. Segurança, só adulto: vão da grade em mm e teste de tombar com a balança de bagagem. Nunca com dedo de criança.
7. Limpeza da grade cronometrada.

Não diga que "resfria o ambiente".

**Garrafa térmica** (cerca de 2 h em 3 dias)

1. Capacidade real, peso e diâmetro.
2. Vazamento: suco de uva, de cabeça para baixo por 30 min sobre papel-toalha. Depois, um dia na mochila.
3. Quente: água recém-fervida. Meça em 6, 12 e 24 h.
4. Frio: 200 g de gelo. Confira em 12, 24 e 36 h.
5. Cheiro: café por 3 dias, uma lavagem, cheire.
6. Queda, só adulto, no último dia: 3 vezes de 1 m na grama. Repita o teste de 6 h.

**Kit para comprar.** Os valores são tetos de orçamento, não preços conferidos. Ninguém checou as lojas ainda.

| Item | Teto |
|---|---|
| Tomada medidora de energia, de 20 A (a de 10 A não aguenta air fryer) | R$ 120 |
| Termômetro culinário tipo espeto | R$ 50 |
| Termômetro infravermelho | R$ 100 |
| Balança de cozinha | R$ 50 |
| Trena e fita métrica | R$ 40 |
| Jarra medidora de 1 L | R$ 35 |
| Tripé de celular | R$ 80 |
| Fita crepe | R$ 15 |
| **Kit básico** | **R$ 490** |
| Para o ventilador: termo-higrômetro e balança de bagagem | R$ 40 e R$ 50 |

Produtos para testar: teto sugerido de R$ 1.200 por mês nos três primeiros meses.

## Regras que protegem o negócio

- **Só diga "testado" quando você testou.** O resto é "pesquisado".
- **"#publi" na primeira linha de todo post com link.** WhatsApp, Telegram e Instagram.
- **Nunca cite nota, número de avaliações ou preço da Amazon.** Isso pode fechar a conta. Na Amazon, só o link.
- **Cadeirinha e produtos regulados sempre com revisão humana.** Protetor solar e repelente também. Você testa o uso, nunca a segurança. Não escreva "a mais segura".
- **Guarde notas fiscais, fotos com data e prints dos testes.** São a prova de cada "testado".
- Recebeu produto de marca? Avise no texto. A marca não lê antes.

## Quando chamar ajuda

Chame o seu marido quando:

- O formulário responder "Não consegui processar" ou o site parar de atualizar.
- Um programa de afiliados pedir documento, bloquear a conta ou mudar regras.
- Uma marca oferecer dinheiro, produto ou contrato.
- Chegar um guia de cadeirinha ou produto regulado e você tiver dúvida.

Chame o contador antes de abrir empresa e quando o primeiro pagamento cair.

Se um rosto de criança for publicado por engano, tire do ar na hora. Depois avise.
