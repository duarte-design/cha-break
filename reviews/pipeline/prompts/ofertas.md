# Tarefa: encontrar ofertas reais em produtos que recomendamos

Hoje é {{hoje}}. Abaixo está a lista de produtos recomendados nos nossos guias, com a faixa de preço normal que já registramos e o histórico recente que temos.
Para cada produto, busque o menor preço atual à vista em lojas brasileiras confiáveis (Mercado Livre loja oficial ou vendedor com reputação alta, Magalu, Shopee loja oficial, Casas Bahia, KaBuM!, Fast Shop). NÃO use nem cite preço da Amazon.

Regras:
- Só é oferta se o preço atual estiver pelo menos 12% abaixo da mediana do nosso histórico, ou abaixo do mínimo da faixa normal quando não houver histórico suficiente.
- Ignore marketplace de vendedor desconhecido, produto usado, recondicionado ou voltagem errada sem aviso.
- Registre todo preço que você conseguir confirmar, sendo oferta ou não (alimenta o nosso histórico).

Saída: UM bloco ```json no formato:
{ "observations": [ { "guide": "slug", "pick": "id", "store": "mercadolivre", "price": 399, "url": "https://...", "seen": "{{hoje}}" } ],
  "deals": [ { "guide": "slug", "pick": "id", "store": "magalu", "url": "https://...", "price": 349, "was": 429, "note": "menor preço que vimos em 60 dias", "found": "{{hoje}}" } ] }
O campo `note` é texto público: voz de equipe editorial, sem citar pessoas.
Nenhum texto depois do bloco.

Produtos:
{{produtos}}
