# Organização e operação

Como a empresa funciona sem depender de uma pessoa no dia a dia. Cada mesa é um agente com função, horário, entregas e limites. O que uma mesa não pode decidir sobe para a Direção (o dono).

## Organograma

| Mesa | Função | Quando roda | Entrega | Não pode |
|---|---|---|---|---|
| **Direção** (humano) | Nome, dinheiro, contas, publicar | Quando quiser | Decisões | (tudo abaixo depende dela só nesses quatro pontos) |
| **Redação** | Escreve o próximo guia da fila | Todo dia, 05:10 | 1 guia validado em `content/guides/` | Alegar teste; usar nota ou preço da Amazon; inventar número |
| **Checagem** | Confere cada guia novo contra as fontes e as regras | Junto com a Redação | Guia aprovado ou devolvido | Aprovar guia com erro do validador |
| **Atualização** | Revisa preços, estoque e fontes dos guias antigos | Seg, qua, sex, 06:20 | Guias com data nova e histórico | Mexer no bloco de teste prático |
| **Comercial** | Links de compra verificados, ofertas, lista de links a gerar | Seg, qua, sex (com Atualização) | Ofertas, `affiliate-links` pendentes | Editar link de gerador; publicar oferta abaixo do piso |
| **Jurídico e conformidade** | Divulgação de afiliado, LGPD, categorias reguladas | Em todo guia; auditoria no domingo | Bloqueio ou liberação | Liberar produto regulado sem revisão humana |
| **Produto e engenharia** | Site, velocidade, acessibilidade, SEO técnico | Domingo, 07:30 | Correções e relatório | Mudar identidade visual sem pedido |
| **Auditoria** | Olha tudo de fora: erros, métricas, pendências da Direção | Domingo, 07:30 | Relatório da semana | Corrigir em silêncio: tudo vai para o relatório |
| **Bancada** (humano, futuro) | Teste prático dos finalistas | Quando houver | Carimbo "Testado" | Testar sem protocolo e fotos |

## Regras de alçada

1. **A máquina decide sozinha:** qual guia escrever, o que atualizar, correções de texto, links de compra verificados, melhorias técnicas.
2. **Vai para revisão humana:** os 5 primeiros guias novos (`agents.approveFirst`), cadeirinhas e demais categorias de segurança, tudo o que é regulado pela Anvisa.
3. **Só a Direção:** colocar o site no ar ou tirar, gastar dinheiro, abrir contas, registrar domínio ou marca, enviar mensagens para fora, apagar conteúdo.

## Onde cada coisa roda

- **Tarefas agendadas do Claude** (sem chave de API): Redação, Atualização/Comercial e Auditoria rodam na sessão do projeto e gravam no ramo de trabalho.
- **GitHub Actions** (`.github/workflows/pentefino-*.yml`): constrói o site a cada mudança e publica quando `PAGES_DEPLOY` está ligado. Os agentes por API ficam prontos para quando houver `ANTHROPIC_API_KEY`.

## Colocar no ar

`node reviews/build/preflight.mjs` mostra o que falta. `reviews/scripts/go-live.sh` publica no GitHub Pages; `--off` tira do ar. Os dois só rodam por ordem da Direção.
