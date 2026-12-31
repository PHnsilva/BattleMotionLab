# Visualizar ataque

Notação · Atividades UML
Catálogo · 608663c5b125670865ffc3df0e9b4f46825c51704c770989563bfa8d7011ea36

Projeto · BattleMotionLab (battle-motion)

Revisão da referência · r1

## Grupos e módulos

Não informado.

## Elementos e responsabilidades

- start · initial · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
- step\_1 · Selecionar cenário e personagem aprovados · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
- step\_2 · Acionar ataque · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
- step\_3 · Observar preparação, execução e retorno · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
- end · final · nó · requisito RF-01 · requisito RF-02 · requisito RF-03

## Relações

- flow\_1 · initial → Selecionar cenário e personagem aprovados · sem rótulo
- flow\_2 · Selecionar cenário e personagem aprovados → Acionar ataque · sem rótulo
- flow\_3 · Acionar ataque → Observar preparação, execução e retorno · sem rótulo
- flow\_4 · Observar preparação, execução e retorno → final · sem rótulo

## Decisões e alternativas

Não informado.

## Fatos da passagem

- RF-01 · Melhorar a apresentação visual dos ataques no recorte de personagens a confirmar.
- RF-02 · Representar a preparação, a execução e o retorno de um ataque.
- RF-03 · Integrar animações ao estado de combate suportado.
- UC-01 · Visualizar ataque

## Fontes

- SRC-02 · docs/entrevista.md#propostas-e-perguntas · r1
- SRC-01 · docs/entrevista.md#informado · r1
- SRC-03 · https://wiki.cobblemon.com/index.php?title=Tutorials/Animation\_Replacement
- SRC-04 · https://blockbench.net/
- SRC-05 · https://modrinth.com/modpack/cobbleverse

## Pendências da passagem

- Q-01 · Quais personagens entram no primeiro recorte?
- Q-02 · Qual versão e carregador serão usados?
- Q-03 · Que tecnologias devem ser adotadas?
- Q-04 · Quais decisões seguem abertas?

A validação estrutural não comprova fatos, aprovação ou evidências.
