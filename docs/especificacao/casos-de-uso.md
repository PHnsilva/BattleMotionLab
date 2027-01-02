# Casos de uso e validação

## UC-01 · Observar efeito de campo

**Ator** · Jogador.

**Pré-condições** · Instância compatível e efeito incluído no recorte.

1. O jogador aciona o efeito durante o combate.
2. A apresentação mostra a animação e o ambiente previstos.
3. Ao concluir ou interromper o efeito, a cena retorna ao estado esperado.

**Requisitos** · RF-01 e RF-02.

## UC-02 · Abrir catálogo

**Ator** · Jogador.

1. O jogador abre a Pokédex e aciona o botão do catálogo.
2. O catálogo apresenta as regiões disponíveis.
3. O jogador escolhe uma região para consultar seus Pokémon.

**Requisitos** · RF-03, RF-04 e RNF-01.

## UC-03 · Consultar Pokémon e animações

**Ator** · Jogador.

1. O jogador navega pelas linhas de uma região, ordenadas pelo ID.
2. Seleciona um Pokémon.
3. A apresentação se expande na área da Pokédex e os cards aparecem abaixo.
4. Ao selecionar um card disponível, o jogador observa a animação correspondente.
5. O jogador retorna à lista ou seleciona outro Pokémon.

A reprodução dos recursos disponíveis deve ser verificada. Cards sem recurso confirmado precisam indicar a indisponibilidade.

**Requisitos** · RF-04, RF-05, RF-06 e RNF-01.

## UC-04 · Consultar disponibilidade

**Ator** · Jogador.

1. O jogador abre o detalhe de um Pokémon.
2. O catálogo apresenta a informação de disponibilidade obtida da fonte validada.
3. Se a informação não estiver disponível, a interface indica a limitação como proposta a validar.

**Requisitos** · RF-07.

## Verificações do projeto

- **Cenas de campo** · Registrar efeito, versão, resultado e transições para RF-01 e RF-02.
- **Catálogo** · Conferir regiões, IDs, ordenação, seleção e cards para RF-03 a RF-06.
- **Animações** · Comparar o recurso demonstrado com o Pokémon e o movimento ou pose indicados no card.
- **Disponibilidade** · Comparar a informação exibida com a fonte validada para RF-07.
- **Compatibilidade e desempenho** · Registrar a combinação testada e medições para RAS-01 e RNF-02.
