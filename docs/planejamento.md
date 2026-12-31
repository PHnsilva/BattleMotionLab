# Planejamento

**Projeto**

BattleMotionLab

**ID do projeto**

battle-motion

**Revisão**

r1

## Itens de trabalho

### WI-01

**Título**

Confirmar versão alvo e recorte de personagens

**Aceite**

- Executar a verificação em uma instância de teste da combinação escolhida.

**Requisitos**

- RAS-01

**Depende de**

Nenhum item informado.

**Fontes**

- SRC-02

### WI-02

**Título**

Definir cenas e ataques de referência

**Aceite**

- Comparar o ataque escolhido antes e depois em uma cena reproduzível.
- Cada ataque selecionado possui uma cena ou procedimento reproduzível.

**Requisitos**

- RF-01
- RF-04

**Depende de**

- WI-01

**Fontes**

- SRC-02

### WI-03

**Título**

Investigar formatos e pontos de integração

**Aceite**

- Executar a verificação em uma instância de teste da combinação escolhida.
- A animação inicia e termina nos eventos definidos para o recorte aprovado.

**Requisitos**

- RAS-01
- RF-03

**Depende de**

- WI-01

**Fontes**

- SRC-02

### WI-04

**Título**

Revisar opções de tecnologia com o responsável

**Aceite**

- Executar a verificação em uma instância de teste da combinação escolhida.

**Requisitos**

- RAS-01

**Depende de**

- WI-03

**Fontes**

- SRC-02

### WI-05

**Título**

Preparar animação de referência

**Aceite**

- Comparar o ataque escolhido antes e depois em uma cena reproduzível.
- As três fases ficam distinguíveis na animação de referência.

**Requisitos**

- RF-01
- RF-02

**Depende de**

- WI-02
- WI-04

**Fontes**

- SRC-02

### WI-06

**Título**

Integrar estados visuais do ataque

**Aceite**

- A animação inicia e termina nos eventos definidos para o recorte aprovado.
- Após o ataque o personagem retorna ao estado visual esperado.

**Requisitos**

- RF-03
- RF-05

**Depende de**

- WI-05

**Fontes**

- SRC-02

### WI-07

**Título**

Verificar transições visuais

**Aceite**

- Registrar evidências de transições e falhas observadas.
- Após o ataque o personagem retorna ao estado visual esperado.

**Requisitos**

- RNF-02
- RF-05

**Depende de**

- WI-06

**Fontes**

- SRC-02

### WI-08

**Título**

Comparar cenários de ataque

**Aceite**

- Cada ataque selecionado possui uma cena ou procedimento reproduzível.
- Conferir que o teste não altera dano nem regras de combate.

**Requisitos**

- RF-04
- RG-01

**Depende de**

- WI-06

**Fontes**

- SRC-02

### WI-09

**Título**

Avaliar compatibilidade no modpack

**Aceite**

- Executar a verificação em uma instância de teste da combinação escolhida.

**Requisitos**

- RAS-01

**Depende de**

- WI-06

**Fontes**

- SRC-02

### WI-10

**Título**

Medir desempenho do cenário

**Aceite**

- Registrar medições comparáveis e definir o limite de aceite com o responsável.

**Requisitos**

- RNF-01

**Depende de**

- WI-06

**Fontes**

- SRC-02

### WI-11

**Título**

Documentar instalação e teste

**Aceite**

- As instruções identificam versões e dependências efetivamente verificadas.

**Requisitos**

- RF-06

**Depende de**

- WI-09

**Fontes**

- SRC-02

### WI-12

**Título**

Revisar evidências e limites da versão

**Aceite**

- Cada ataque selecionado possui uma cena ou procedimento reproduzível.
- Registrar medições comparáveis e definir o limite de aceite com o responsável.
- Executar a verificação em uma instância de teste da combinação escolhida.

**Requisitos**

- RF-04
- RNF-01
- RAS-01

**Depende de**

- WI-07
- WI-08
- WI-10
- WI-11

**Fontes**

- SRC-02

## Detalhamento de planejamento

<!-- dodocx:begin planning sha256=fbc09fa72197e058a29bb441a66a38520e58e2627ef881c1014436c2f74a61f9 -->
<!-- dodocx:item {"version":2,"entry":{"id":"PL-01","kind":"planning","title":"Planejamento Draftus","revision":"r1","order":1,"sourceIds":[],"result":".mytools/manifestos/planejamento.json","resultSha256":"ff9c66b05c603474ca8ddca1314257fbd26b0781fca83eee4934274bcf6cb981","outputs":[{"kind":"work-plan","path":".mytools/draftus/plano-projecao.json","sha256":"11d91e693635d1cd35df36bfc415eae48c6bdb451dcc1ce4323a7bd34f53e7a2"},{"kind":"work-result","path":".mytools/draftus/resultado-issues.json","sha256":"ab9182486ea4020b265b6b7ca0d78148481b16e167c59c996aba3040fa5213bf"}],"details":[{"id":"WI-01","title":"Confirmar versão alvo e recorte de personagens","references":[],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/14"},{"id":"WI-02","title":"Definir cenas e ataques de referência","references":["WI-01"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/15"},{"id":"WI-03","title":"Investigar formatos e pontos de integração","references":["WI-01"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/16"},{"id":"WI-04","title":"Revisar opções de tecnologia com o responsável","references":["WI-03"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/17"},{"id":"WI-05","title":"Preparar animação de referência","references":["WI-02","WI-04"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/18"},{"id":"WI-06","title":"Integrar estados visuais do ataque","references":["WI-05"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/19"},{"id":"WI-07","title":"Verificar transições visuais","references":["WI-06"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/20"},{"id":"WI-08","title":"Comparar cenários de ataque","references":["WI-06"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/21"},{"id":"WI-09","title":"Avaliar compatibilidade no modpack","references":["WI-06"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/22"},{"id":"WI-10","title":"Medir desempenho do cenário","references":["WI-06"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/23"},{"id":"WI-11","title":"Documentar instalação e teste","references":["WI-09"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/24"},{"id":"WI-12","title":"Revisar evidências e limites da versão","references":["WI-07","WI-08","WI-10","WI-11"],"url":"https://github.com/PHnsilva/BattleMotionLab/issues/25"}]}} -->
- **PL-01 · Planejamento Draftus** · r1 · [work-plan](../.mytools/draftus/plano-projecao.json) · [work-result](../.mytools/draftus/resultado-issues.json)
  - WI-01 · Confirmar versão alvo e recorte de personagens · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/14)
  - WI-02 · Definir cenas e ataques de referência · Depende de WI-01 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/15)
  - WI-03 · Investigar formatos e pontos de integração · Depende de WI-01 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/16)
  - WI-04 · Revisar opções de tecnologia com o responsável · Depende de WI-03 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/17)
  - WI-05 · Preparar animação de referência · Depende de WI-02, WI-04 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/18)
  - WI-06 · Integrar estados visuais do ataque · Depende de WI-05 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/19)
  - WI-07 · Verificar transições visuais · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/20)
  - WI-08 · Comparar cenários de ataque · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/21)
  - WI-09 · Avaliar compatibilidade no modpack · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/22)
  - WI-10 · Medir desempenho do cenário · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/23)
  - WI-11 · Documentar instalação e teste · Depende de WI-09 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/24)
  - WI-12 · Revisar evidências e limites da versão · Depende de WI-07, WI-08, WI-10, WI-11 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/25)
<!-- dodocx:end planning -->
