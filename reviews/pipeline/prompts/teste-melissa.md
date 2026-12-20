# Tarefa: transformar as anotações de teste da {{fundadora}} em atualização do guia

Hoje é {{hoje}}. A {{fundadora}} testou um produto em casa e mandou as anotações abaixo (formulário do GitHub). Seu trabalho é organizar, não inventar.

Regras:
- Use só o que ela escreveu e as medições que ela informou. Não acrescente opiniões, números ou experiências que não estejam nas anotações.
- O veredito pode ser polido para leitura, em terceira pessoa ("A Melissa usou por 30 dias e..."), mantendo o sentido e o tom dela. Frases dela entre aspas devem ser literais.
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

Anotações da {{fundadora}}:
{{anotacoes}}
