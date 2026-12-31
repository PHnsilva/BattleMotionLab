# Validação do fluxo

## Resultado

A sequência local Dodocx, Nodiagramn e Draftus foi executada com as CLIs reais. O MyTools conferiu os arquivos registrados e o retorno documental. O [Project 33](https://github.com/users/PHnsilva/projects/33) contém 12 issues do [repositório](https://github.com/PHnsilva/BattleMotionLab). A prévia repetida do Draftus retornou zero ações e zero pendências.

## Evidências

- [Entrevista](entrevista.md), [entrada estruturada](../entradas/dodocx.json) e [passagem](projeto/passagem.json).
- [Casos de uso](diagramas/casos.png) e [atividade](diagramas/atividade.png), com JSON, Markdown e rastreio na mesma pasta. Os PNGs foram conferidos visualmente.
- [Plano](planejamento/plano.json), [revisão](planejamento/revisao.json) e [resultado aplicado](planejamento/resultado.json).
- [Fluxo](../fluxo.json), [recibo da sequência](../dodocx-sync.json) e [retorno à raiz](../dodocx-sync-raiz.json).
- [Configuração de execução](../entradas/execucao.json) e [manifesto de sincronização](../entradas/sincronizacao.json).

## Alternativas verificadas

- O Dodocx revisou um documento em arquivo separado e converteu uma cópia para PDF. O hash do original permaneceu igual.
- O Nodiagramn consultou, alterou, reverteu e recusou uma alteração com revisão antiga em uma cópia do modelo.
- O Draftus aplicou apenas uma nova view ao Project existente. As 12 issues conservaram títulos, descrições, estados e rótulos. O [pedido de reconciliação](../entradas/reconciliacao.json) identifica o alvo.
- A prévia da reconciliação repetida retornou zero ações. Um checkout limpo também passou pela verificação e pela retomada local do fluxo.
- O MyTools recusou um hash de aprovação incorreto e retomou a sequência sem duplicar o planejamento.

## Correções e limites

A primeira passagem revelou um ciclo artificial na projeção de dependências, uma pendência de campo em Projects pessoais e títulos repetidos na documentação. As versões locais corrigidas foram usadas na execução final. Os PRs das ferramentas devem ser revisados e integrados antes de essas mudanças estarem disponíveis nas branches padrão.

Na repetição final foram usadas as revisões publicadas nos PRs [Dodocx #4](https://github.com/PHnsilva/Dodocx/pull/4) `1aa765d`, [Nodiagramn #47](https://github.com/PHnsilva/Nodiagramn/pull/47) `8be105f` sobre [#48](https://github.com/PHnsilva/Nodiagramn/pull/48) `0e4c1d9`, [Draftus #19](https://github.com/PHnsilva/Draftus/pull/19) `9fbf561` e [MyTools #6](https://github.com/PHnsilva/MyTools/pull/6) `61698f2`. A prévia com as revisões publicadas revelou que o Draftus ainda não incluía `handoff-preview`. Após a atualização do #19, a sequência foi executada em pasta nova, com autorização do plano para o Project existente e sincronização documental. O resultado registrou 12 issues e zero pendências. O MyTools conferiu os arquivos e o recibo.

As revisões estão em PRs e dependem da integração de suas bases. A execução não implementa o mod e não aprova as tecnologias. A entrevista contém propostas e questões abertas para revisão. Não foi realizado benchmark de tokens.
