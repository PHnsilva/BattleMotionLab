# Arquitetura da extensão

Projeto BattleMotionLab · battle-motion

Revisão r2

## Arquitetura

### ADR-01

Tipo Decisão

Fato

Avaliar recursos de animação do Cobblemon e um mod de integração antes de escolher o mecanismo.

Estado

proposed

Justificativa

A escolha depende da versão e dos eventos disponíveis.

Restrições

- Versões, eventos de integração, licença e custos de dependências ainda precisam ser verificados.
- Não redistribuir ativos do jogo ou do modpack sem autorização.

Requisitos

- RAS-01
- RF-03

Fontes SRC-02

### AR-01

Tipo Arquitetura

Fato

Separar a definição das animações da integração com os estados de combate.

Estado

proposed

Justificativa

A separação proposta facilita verificar os eventos de combate e as transições visuais.

Padrões

- Separação proposta entre animação e integração; decisão ainda não aprovada.

Componentes

- Definição de animações
- Integração com eventos de combate
- Cenários de validação

Requisitos

- RF-02
- RF-03

Fontes SRC-02

## Dúvidas em aberto

### Q-01

Pergunta

Quais personagens entram no primeiro recorte?

Fontes SRC-02

### Q-02

Pergunta

Qual versão e carregador serão usados?

Fontes SRC-02

### Q-03

Pergunta

Que tecnologias devem ser adotadas?

Fontes SRC-02

### Q-04

Pergunta

Quais decisões seguem abertas?

Fontes SRC-02

### Q-05

Pergunta

Quais ataques e cenas entram na primeira entrega?

Fontes SRC-02

### Q-06

Pergunta

Qual limite de desempenho será aceito e em qual ambiente?

Fontes SRC-02

### Q-07

Pergunta

Haverá suporte a multiplayer e como será distribuído o mod?

Fontes SRC-02

## Fontes

- SRC-02 · Propostas de refinamento da entrevista, sujeitas a revisão · revisão r1

## Diagramas

<!-- dodocx:begin diagrams sha256=ac4e6d3edf71dfaf4c7e64d82572017fa4cccc3f76343733a35fe342e33c558f -->
<!-- dodocx:ref DG-b2a08d077545a099 sha256=2d4f73d85fcd9ee94a143d6e40d0d848a148844d8bfba7017daadb48ec8b4b9c -->
- [Diagramas](diagramas/diagramas.md)
<!-- dodocx:ref DG-f651616d85978f10 sha256=6c0748d5bcd25af890d20ed7ea1f817ceb755f21d4cb07b80e64f7e47662f647 -->
<!-- dodocx:ref DG-6df622e59070d943 sha256=f2542aae28ec437cc2444918f1c318362bad351130af51303a3e6e2b91071485 -->
<!-- dodocx:ref DG-f971c8aa0897499c sha256=d92234321ddc61421f49e48e8c9ac8e59d7edb2cac5a50ad3c4f5a916975a6d5 -->
<!-- dodocx:ref DG-9e92609f1d4e55ec sha256=2e868baf4c46db73fafc869b18fd4b5b019e401b28bf6b1f5c8ef37bc9985881 -->
<!-- dodocx:ref DG-114ec1c48afb5d63 sha256=798ca1faabc7ba64947fa129fb8c29b830f25be9bd6e90b723178b0bba051564 -->
<!-- dodocx:ref DG-9366933dab35a59d sha256=4f0da2efa5c6a559fc4f0c02d7f7f7017ac147332acd097b17bb30eceb675a14 -->
<!-- dodocx:end diagrams -->
