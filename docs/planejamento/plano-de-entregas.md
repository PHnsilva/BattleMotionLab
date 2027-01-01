# Plano de entregas

Projeto BattleMotionLab · battle-motion

Revisão r2

## Itens de trabalho

### WI-01

Título

Confirmar versão alvo e recorte de personagens

Aceite

- Executar a verificação em uma instância de teste da combinação escolhida.

Requisitos

- RAS-01

Marco

MS-01

Fontes SRC-02

### WI-02

Título

Definir cenas e ataques de referência

Aceite

- Comparar o ataque escolhido antes e depois em uma cena reproduzível.
- Cada ataque selecionado possui uma cena ou procedimento reproduzível.

Requisitos

- RF-01
- RF-04

Depende de

- WI-01

Marco

MS-01

Fontes SRC-02

### WI-03

Título

Investigar formatos e pontos de integração

Aceite

- Executar a verificação em uma instância de teste da combinação escolhida.
- A animação inicia e termina nos eventos definidos para o recorte aprovado.

Requisitos

- RAS-01
- RF-03

Depende de

- WI-01

Marco

MS-01

Fontes SRC-02

### WI-04

Título

Revisar opções de tecnologia com o responsável

Aceite

- Executar a verificação em uma instância de teste da combinação escolhida.

Requisitos

- RAS-01

Depende de

- WI-03

Marco

MS-01

Fontes SRC-02

### WI-05

Título

Preparar animação de referência

Aceite

- Comparar o ataque escolhido antes e depois em uma cena reproduzível.
- As três fases ficam distinguíveis na animação de referência.

Requisitos

- RF-01
- RF-02

Depende de

- WI-02
- WI-04

Marco

MS-02

Fontes SRC-02

### WI-06

Título

Integrar estados visuais do ataque

Aceite

- A animação inicia e termina nos eventos definidos para o recorte aprovado.
- Após o ataque o personagem retorna ao estado visual esperado.

Requisitos

- RF-03
- RF-05

Depende de

- WI-05

Marco

MS-02

Fontes SRC-02

### WI-07

Título

Verificar transições visuais

Aceite

- Registrar evidências de transições e falhas observadas.
- Após o ataque o personagem retorna ao estado visual esperado.

Requisitos

- RNF-02
- RF-05

Depende de

- WI-06

Marco

MS-03

Fontes SRC-02

### WI-08

Título

Comparar cenários de ataque

Aceite

- Cada ataque selecionado possui uma cena ou procedimento reproduzível.
- Conferir que o teste não altera dano nem regras de combate.

Requisitos

- RF-04
- RG-01

Depende de

- WI-06

Marco

MS-03

Fontes SRC-02

### WI-09

Título

Avaliar compatibilidade no modpack

Aceite

- Executar a verificação em uma instância de teste da combinação escolhida.

Requisitos

- RAS-01

Depende de

- WI-06

Marco

MS-03

Fontes SRC-02

### WI-10

Título

Medir desempenho do cenário

Aceite

- Registrar medições comparáveis e definir o limite de aceite com o responsável.

Requisitos

- RNF-01

Depende de

- WI-06

Marco

MS-03

Fontes SRC-02

### WI-11

Título

Documentar instalação e teste

Aceite

- As instruções identificam versões e dependências efetivamente verificadas.

Requisitos

- RF-06

Depende de

- WI-09

Marco

MS-04

Fontes SRC-02

### WI-12

Título

Revisar evidências e limites da versão

Aceite

- Cada ataque selecionado possui uma cena ou procedimento reproduzível.
- Registrar medições comparáveis e definir o limite de aceite com o responsável.
- Executar a verificação em uma instância de teste da combinação escolhida.

Requisitos

- RF-04
- RNF-01
- RAS-01

Depende de

- WI-07
- WI-08
- WI-10
- WI-11

Marco

MS-04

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

## Marcos

### MS-01 · Definição e pesquisa

Confirmar o recorte e avaliar opções de integração.

Fontes SRC-02

### MS-02 · Animação e integração

Preparar a referência visual e integrar os estados do ataque.

Fontes SRC-02

### MS-03 · Validação no modpack

Verificar transições, compatibilidade e desempenho.

Fontes SRC-02

### MS-04 · Documentação e revisão

Documentar instalação e revisar as evidências da versão.

Fontes SRC-02

## Fontes

- SRC-02 · Propostas de refinamento da entrevista, sujeitas a revisão · revisão r1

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
