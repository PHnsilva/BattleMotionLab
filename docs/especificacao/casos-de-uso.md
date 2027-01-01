# Casos de uso

Projeto BattleMotionLab · battle-motion

Revisão r2

### UC-01 · Visualizar ataque

Ator

Jogador

Gatilho

Acionar um ataque no jogo

Pré-condições

- Instância de teste compatível e personagem selecionado

Passos

1. Selecionar cenário e personagem aprovados
2. Acionar ataque
3. Observar preparação, execução e retorno

Alternativas e exceções

- Se não houver animação para o ataque, manter o comportamento original e registrar a limitação.

Resultado

O jogador observa o ataque e o retorno ao estado visual esperado.

Requisitos

- RF-01
- RF-02
- RF-03

Fontes SRC-02

### UC-02 · Verificar transição

Ator

Testador

Gatilho

Encerrar ou interromper um ataque

Pré-condições

- Ataque de referência em execução

Passos

1. Executar ataque
2. Observar retorno ao estado anterior
3. Registrar evidência

Alternativas e exceções

- Se houver transição incorreta, registrar a cena e a versão.

Resultado

Evidência da transição visual registrada.

Requisitos

- RF-05
- RNF-02

Fontes SRC-02

### UC-03 · Comparar ataques

Ator

Testador

Gatilho

Comparar o cenário de referência

Pré-condições

- Cenas e versões registradas

Passos

1. Selecionar ataques de referência
2. Executar cada cena
3. Registrar diferenças

Alternativas e exceções

- Se as condições divergirem, repetir a comparação em condições equivalentes.

Resultado

Diferenças visuais documentadas.

Requisitos

- RF-04

Fontes SRC-02

### UC-04 · Verificar compatibilidade

Ator

Testador

Gatilho

Carregar o mod na instância de teste

Pré-condições

- Versões alvo e dependências confirmadas

Passos

1. Preparar instância com versões aprovadas
2. Carregar o mod
3. Executar cenário e registrar falhas

Alternativas e exceções

- Se a instância falhar, registrar o erro e interromper o teste.

Resultado

Compatibilidade da combinação registrada.

Requisitos

- RAS-01

Fontes SRC-02

### UC-05 · Medir desempenho

Ator

Testador

Gatilho

Executar a medição controlada

Pré-condições

- Cenário e ambiente registrados

Passos

1. Preparar cenário controlado
2. Medir sem e com a alteração
3. Registrar condições e resultados

Alternativas e exceções

- Se a medição não for comparável, registrar a limitação.

Resultado

Medições com e sem mod disponíveis para revisão.

Requisitos

- RNF-01

Fontes SRC-02

### UC-06 · Instalar para teste

Ator

Jogador

Gatilho

Preparar o ambiente de teste

Pré-condições

- Versões e origem dos arquivos conferidas

Passos

1. Consultar versões verificadas
2. Instalar dependências aprovadas
3. Abrir a instância de teste

Alternativas e exceções

- Se houver incompatibilidade, não prosseguir com a instalação.

Resultado

Instância de teste preparada ou impedimento registrado.

Requisitos

- RF-06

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
