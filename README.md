# Documentação do projeto

Projeto BattleMotionLab · battle-motion

Revisão r2

## Escopo

Proposta de um mod para melhorar as animações dos ataques e das lutas no modpack Cobbleverse, de Minecraft. O recorte de personagens, a versão alvo e as tecnologias ainda serão escolhidos. A primeira entrega proposta se concentra na apresentação visual e preserva as regras de combate existentes.

Fontes SRC-01

## Documentos

- [Escopo da extensão](docs/produto/escopo-da-extensao.md)
- [Requisitos e regras](docs/especificacao/requisitos-e-regras.md)
- [Casos de uso](docs/especificacao/casos-de-uso.md)
- [Arquitetura da extensão](docs/arquitetura/arquitetura-da-extensao.md)
- [Plano de entregas](docs/planejamento/plano-de-entregas.md)
- [Fluxos de interface](docs/experiencia/fluxos-de-interface.md)
- [Diagramas](docs/arquitetura/diagramas/diagramas.md)

## Fontes

- SRC-01 · Escopo informado por Pedro nesta conversa · revisão r1

## Diagramas

<!-- dodocx:begin diagrams sha256=565909adbe355702a57ccc4e22163184ab8942b345963a3c36403f463800637b -->
<!-- dodocx:ref DG-b2a08d077545a099 sha256=2d4f73d85fcd9ee94a143d6e40d0d848a148844d8bfba7017daadb48ec8b4b9c -->
<!-- dodocx:ref DG-f651616d85978f10 sha256=6c0748d5bcd25af890d20ed7ea1f817ceb755f21d4cb07b80e64f7e47662f647 -->
<!-- dodocx:ref DG-6df622e59070d943 sha256=f2542aae28ec437cc2444918f1c318362bad351130af51303a3e6e2b91071485 -->
<!-- dodocx:ref DG-f971c8aa0897499c sha256=d92234321ddc61421f49e48e8c9ac8e59d7edb2cac5a50ad3c4f5a916975a6d5 -->
<!-- dodocx:ref DG-9e92609f1d4e55ec sha256=2e868baf4c46db73fafc869b18fd4b5b019e401b28bf6b1f5c8ef37bc9985881 -->
<!-- dodocx:ref DG-114ec1c48afb5d63 sha256=798ca1faabc7ba64947fa129fb8c29b830f25be9bd6e90b723178b0bba051564 -->
<!-- dodocx:ref DG-9366933dab35a59d sha256=4f0da2efa5c6a559fc4f0c02d7f7f7017ac147332acd097b17bb30eceb675a14 -->
<!-- dodocx:end diagrams -->

## Planejamento

<!-- dodocx:begin planning sha256=6723faada9a196cc7cf34b2984578254c5d2b83f535e4da0d4b06547d91d860b -->
<!-- dodocx:ref PL-961523c12c1dc8bb sha256=c51e66f0dbb9258151347fbef775498cfd539fbf0345da3e47b9eaab73dc6a80 -->
- **Plano de entregas**
  - Fontes SRC-02
  - Confirmar versão alvo e recorte de personagens
  - Definir cenas e ataques de referência · Depende de Confirmar versão alvo e recorte de personagens
  - Investigar formatos e pontos de integração · Depende de Confirmar versão alvo e recorte de personagens
  - Revisar opções de tecnologia com o responsável · Depende de Investigar formatos e pontos de integração
  - Preparar animação de referência · Depende de Definir cenas e ataques de referência, Revisar opções de tecnologia com o responsável
  - Integrar estados visuais do ataque · Depende de Preparar animação de referência
  - Verificar transições visuais · Depende de Integrar estados visuais do ataque, Preparar animação de referência
  - Comparar cenários de ataque · Depende de Integrar estados visuais do ataque
  - Avaliar compatibilidade no modpack · Depende de Integrar estados visuais do ataque
  - Medir desempenho do cenário · Depende de Integrar estados visuais do ataque
  - Documentar instalação e teste · Depende de Avaliar compatibilidade no modpack
  - Revisar evidências e limites da versão · Depende de Verificar transições visuais, Comparar cenários de ataque, Medir desempenho do cenário, Documentar instalação e teste
<!-- dodocx:end planning -->
