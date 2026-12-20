# Tarefa: revisar e atualizar um guia publicado

Hoje é {{hoje}}. O guia abaixo foi atualizado pela última vez em {{atualizado}}. Verifique na web, para cada escolha:
- se o modelo ainda está à venda no Brasil, e se saiu sucessor;
- a faixa de preço atual nas lojas (exceto Amazon), com data;
- notas e número de avaliações atualizados (exceto Amazon), com data;
- recalls, novos testes publicados, mudança de reputação da marca, padrões novos de reclamação;
- lançamentos que mereçam entrar ou trocar de posição.

Regras desta tarefa:
- Não altere nada dentro dos campos `melissa` (são testes práticos reais da equipe). Não remova uma escolha que tenha `melissa.tested: true`.
- Mude a escolha principal só com motivo forte e explique no `changeNote`.
- O texto público fala sempre como equipe editorial ("a equipe do {{marca}}", "teste prático"); nunca cite nome de pessoa, família, filhos, casa ou cidade da equipe. Corrija qualquer trecho antigo que faça isso.
- Mantenha o que continua certo. Atualize `updated` para {{hoje}} e os `asOf` que você conferiu.

Saída: UM bloco ```json com o guia completo atualizado, mais o campo extra `changeNote` (uma ou duas frases em português dizendo o que mudou, para o histórico público). Se nada relevante mudou, `changeNote` deve dizer "Revisão de rotina: preços e disponibilidade conferidos." Nenhum texto depois do bloco.

Especificação:
{{especificacao}}

Guia atual:
```json
{{guia}}
```
