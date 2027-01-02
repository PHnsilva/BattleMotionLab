# Instruções do ArceusLab - Coliseu

## Responsabilidades

Pedro é o líder técnico, organiza as demandas e revisa as alterações. Gabriel (GpNonato) e Antônio são desenvolvedores. Gabriel Jorge (GabrielJSV) é o responsável pelo projeto e idealizador.

## Controle de alterações

- Nunca altere ou envie diretamente para main.
- Somente Pedro envia branches ao repositório, abre PRs e autoriza a integração na main após revisar e validar o conteúdo. O GitHub pode receber PRs externos, mas apenas Pedro pode integrá-los.
- Não faça push, abra ou atualize PRs, faça merge, publique versões ou altere configurações remotas sem instrução explícita de Pedro.
- Trabalhe em uma branch local própria. Preserve alterações existentes e não reescreva o histórico compartilhado.
- Antes de concluir, execute a validação pertinente e informe os resultados e as pendências.

## Documentação e planejamento

- Use o README para apresentar o estado real e apontar a documentação.
- Registre fatos confirmados separadamente das propostas. Não invente versões, decisões, prazos ou resultados.
- Relacione requisitos, casos de uso, critérios de aceite e issues. Pedro revisa e organiza as demandas antes da criação ou alteração de issues.
- Diagramas devem ser mantidos pelo Nodiagramn e conferidos visualmente. Fontes internas das ferramentas ficam em .mytools.

## Segurança e testes

- Não inclua credenciais nem dados pessoais nas evidências.
- Execute `node --test scripts/validar-documentacao.mjs` para mudanças documentais.
- Os testes do mod serão acrescentados quando houver código e ambiente definidos.
