# Arquitetura

**Projeto**

BattleMotionLab

**ID do projeto**

battle-motion

**Revisão**

r1

## Fatos de arquitetura

### ADR-01

**Tipo**

decision

**Fato**

Avaliar recursos de animação do Cobblemon e um mod de integração antes de escolher o mecanismo.

**Estado**

proposed

**Justificativa**

A escolha depende da versão e dos eventos disponíveis.

**Restrições**

- Versões, eventos de integração, licença e custos de dependências ainda precisam ser verificados.
- Não redistribuir ativos do jogo ou do modpack sem autorização.

**Requisitos**

- RAS-01
- RF-03

**Fontes**

- SRC-02
- SRC-03

### AR-01

**Tipo**

architecture

**Fato**

Separar a definição das animações da integração com os estados de combate.

**Estado**

proposed

**Justificativa**

A separação proposta facilita verificar os eventos de combate e as transições visuais. Consulte os [diagramas do projeto](diagramas/diagramas.md).

**Padrões**

- Separação proposta entre animação e integração; decisão ainda não aprovada.

**Componentes**

- Definição de animações
- Integração com eventos de combate
- Cenários de validação

**Tecnologias**

- Blockbench — criação de animações; verificar exportação e plugins. https://www.blockbench.net/
- Blender — alternativa de criação; verificar o formato de exportação. https://www.blender.org/
- Fabric Loader — carregador candidato, condicionado à versão alvo. https://github.com/FabricMC/fabric-loader
- GeckoLib — biblioteca candidata; confirmar se a integração exige seu uso. https://github.com/bernie-g/geckolib
- Cobblemon Poser — investigar o contrato da versão alvo. https://wiki.cobblemon.com/index.php?title=Tutorials/Animation_Replacement

**Requisitos**

- RF-02
- RF-03

**Fontes**

- SRC-02

## Diagramas

<!-- dodocx:begin diagrams sha256=66ac71927fbf01da5b07b38f304ee35b381958d20c22faa97b250889ad0e85b2 -->
<!-- dodocx:item {"version":2,"entry":{"id":"DG-ATIVIDADE-UC-01","kind":"diagrams","title":"UC-01 · Visualizar ataque","revision":"r1","order":1,"sourceIds":[],"result":".mytools/manifestos/atividade-uc-01.json","resultSha256":"94c5b9b3bdb5a2ea80d577bfb877ed11dcee35148b59e5b14edb13198a0f552a","outputs":[{"kind":"diagram-source","path":".mytools/diagramas/atividade-uc-01.json","sha256":"e9dd4174b5ddb36c3d3bb4bade9bcf450dc6505c364df19eb9cec28e7589c637"},{"kind":"diagram-image","path":"docs/diagramas/atividade-uc-01.png","sha256":"d66284210b1809b47e112d39e46d0565038ec7acdd3935b4d1287e6dd0551676"}],"details":[]}} -->
- **DG-ATIVIDADE-UC-01 · UC-01 · Visualizar ataque** · r1 · [diagram-source](../.mytools/diagramas/atividade-uc-01.json) · [diagram-image](diagramas/atividade-uc-01.png)
  ![UC-01 · Visualizar ataque](diagramas/atividade-uc-01.png)
<!-- dodocx:item {"version":2,"entry":{"id":"DG-CASOS","kind":"diagrams","title":"BattleMotionLab","revision":"r1","order":2,"sourceIds":[],"result":".mytools/manifestos/casos.json","resultSha256":"126ecbeb2b84396936e579577b175a044723abc553f7aef85f318c6b608a0a4e","outputs":[{"kind":"diagram-source","path":".mytools/diagramas/casos.json","sha256":"47d909c3f39162aef7f9aa024e9f214e020aadad892ec85ee401c3d3623e5a55"},{"kind":"diagram-image","path":"docs/diagramas/casos.png","sha256":"d76ad26aa7745f714c8ca812eba27798663944d7be43a957f67cd2e563a5bec2"}],"details":[]}} -->
- **DG-CASOS · BattleMotionLab** · r1 · [diagram-source](../.mytools/diagramas/casos.json) · [diagram-image](diagramas/casos.png)
  ![BattleMotionLab](diagramas/casos.png)
<!-- dodocx:item {"version":2,"entry":{"id":"DG-IMPLANTACAO-PROPOSTA","kind":"diagrams","title":"BattleMotionLab · implantação proposta","revision":"r1","order":3,"sourceIds":[],"result":".mytools/manifestos/implantacao-proposta.json","resultSha256":"b477aa35f4ff5e974e9883e94ad22e302b98d1b50832308ece834bc72fff818d","outputs":[{"kind":"diagram-source","path":".mytools/diagramas/implantacao-proposta.json","sha256":"0c529f70a46e7c97afa6fda19aff27f26336a335802deaefb5aa70695bcc6416"},{"kind":"diagram-image","path":"docs/diagramas/implantacao-proposta.png","sha256":"f5296df473804af493266e106e460cc2a7e724d5d3162af41385cb0a3bfbfb21"}],"details":[]}} -->
- **DG-IMPLANTACAO-PROPOSTA · BattleMotionLab · implantação proposta** · r1 · [diagram-source](../.mytools/diagramas/implantacao-proposta.json) · [diagram-image](diagramas/implantacao-proposta.png)
  ![BattleMotionLab · implantação proposta](diagramas/implantacao-proposta.png)
<!-- dodocx:item {"version":2,"entry":{"id":"DG-VALIDACAO-UC-04","kind":"diagrams","title":"UC-04 · Verificar compatibilidade","revision":"r1","order":4,"sourceIds":[],"result":".mytools/manifestos/validacao-uc-04.json","resultSha256":"2ca4ec2d54a214600cf2c7ea5af3383ac5253dcd794fcd26db99a63a1eadc936","outputs":[{"kind":"diagram-source","path":".mytools/diagramas/validacao-uc-04.json","sha256":"88dcf5ff99ff6de04caccf94ddfcbf4e1cc84293aea3552ef280d0b9c2d3a291"},{"kind":"diagram-image","path":"docs/diagramas/validacao-uc-04.png","sha256":"3be1e6fd7dc60001cbc5f1d9ed18b2c2e46e630e0fbc03e0c564af5f56865b75"}],"details":[]}} -->
- **DG-VALIDACAO-UC-04 · UC-04 · Verificar compatibilidade** · r1 · [diagram-source](../.mytools/diagramas/validacao-uc-04.json) · [diagram-image](diagramas/validacao-uc-04.png)
  ![UC-04 · Verificar compatibilidade](diagramas/validacao-uc-04.png)
<!-- dodocx:end diagrams -->
