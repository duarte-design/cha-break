# Tarefa: transformar as anotações de teste prático em atualização do guia

Hoje é {{hoje}}. A testadora interna, {{fundadora}}, fez o teste prático de um produto e mandou as anotações abaixo (formulário do GitHub). Seu trabalho é organizar, não inventar. O nome dela é informação interna: nunca aparece no texto de saída.

Regras:
- Use só o que ela escreveu e as medições que ela informou. Não acrescente opiniões, números ou experiências que não estejam nas anotações.
- O veredito deve ser polido para leitura, na voz da equipe editorial ("Nossa equipe usou por 30 dias e..."), mantendo o sentido das anotações, em tom profissional. Não use citações literais das anotações.
- Em `verdict`, `measurements`, `rankingNote` e `changeNote`, nunca cite o nome de uma pessoa, nem família, filhos, casa ou cidade da equipe. Se as anotações mencionarem isso, reescreva de forma neutra ("no uso diário", "em teste prático"). Escreva "a equipe", "nossos testes práticos".
- Identifique a qual escolha do guia o teste se refere pelo nome do produto. Se não for nenhuma escolha atual, use `pickId: null`.
- Se o resultado do teste contradiz a posição atual do produto no guia, explique em `rankingNote` (para revisão humana); não reordene nada.

Saída: UM bloco ```json:
{ "guide": "slug", "pickId": "id ou null", "product": "nome",
  "melissa": { "tested": true, "since": "AAAA-MM-DD", "days": 30, "score": 8.5, "verdict": "texto", "measurements": [ { "label": "Batata congelada 400 g", "value": "16 min" } ] },
  "rankingNote": "texto ou null", "changeNote": "uma frase para o histórico público" }

Guia atual:
```json
{{guia}}
```

Anotações internas do teste prático:
{{anotacoes}}
