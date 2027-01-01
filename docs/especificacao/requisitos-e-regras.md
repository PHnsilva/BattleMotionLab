# Requisitos e regras

Projeto BattleMotionLab · battle-motion

Revisão r2

## Requisitos

### RF-01

Categoria RF

Descrição

Melhorar a apresentação visual dos ataques no recorte de personagens a confirmar.

Estímulo

Selecionar ataque no recorte aprovado

Resposta

Exibir a animação correspondente

Aceite

- Comparar o ataque escolhido antes e depois em uma cena reproduzível.

Fontes SRC-02

### RF-02

Categoria RF

Descrição

Representar a preparação, a execução e o retorno de um ataque.

Estímulo

Iniciar a execução visual de um ataque

Resposta

Apresentar preparação, execução e retorno

Aceite

- As três fases ficam distinguíveis na animação de referência.

Depende de

- RF-01

Fontes SRC-02

### RF-03

Categoria RF

Descrição

Integrar animações ao estado de combate suportado.

Estímulo

Receber o evento de combate suportado

Resposta

Iniciar e encerrar a animação no evento correspondente

Aceite

- A animação inicia e termina nos eventos definidos para o recorte aprovado.

Depende de

- RF-02

Fontes SRC-02

### RF-04

Categoria RF

Descrição

Permitir verificar diferentes ataques no cenário de teste.

Estímulo

Executar cenas de referência

Resposta

Permitir comparar os resultados por ataque

Aceite

- Cada ataque selecionado possui uma cena ou procedimento reproduzível.

Depende de

- RF-03

Fontes SRC-02

### RF-05

Categoria RF

Descrição

Preservar o comportamento visual fora do ataque.

Estímulo

Concluir ou interromper o ataque

Resposta

Restaurar o estado visual esperado

Aceite

- Após o ataque o personagem retorna ao estado visual esperado.

Depende de

- RF-03

Fontes SRC-02

### RF-06

Categoria RF

Descrição

Disponibilizar instruções para instalar e verificar o mod na versão alvo.

Estímulo

Preparar uma instância de teste

Resposta

Orientar a instalação com versões verificadas

Aceite

- As instruções identificam versões e dependências efetivamente verificadas.

Fontes SRC-02

### RNF-01

Categoria RNF

Descrição

Avaliar o impacto das animações no desempenho do cliente.

Aceite

- Registrar medições comparáveis e definir o limite de aceite com o responsável.

Fontes SRC-02

### RNF-02

Categoria RNF

Descrição

Evitar falhas visuais nas transições do recorte escolhido.

Aceite

- Registrar evidências de transições e falhas observadas.

Depende de

- RF-02

Fontes SRC-02

### RAS-01

Categoria RAS

Requisito arquiteturalmente significativo.

Descrição

Manter compatibilidade com a combinação de versões aprovada do modpack.

Aceite

- Executar a verificação em uma instância de teste da combinação escolhida.

Fontes SRC-02

### RG-01

Tipo Regra

Categoria RG

Descrição

Preservar regras de combate existentes enquanto a proposta visual for adotada.

Aceite

- Conferir que o teste não altera dano nem regras de combate.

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
