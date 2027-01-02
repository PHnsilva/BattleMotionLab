# Requisitos e regras

Os requisitos traduzem o MVP informado em verificações propostas. A equipe ainda precisa confirmar versões, fontes e cenas de aceite.

## Requisitos funcionais

- **RF-01 · Efeitos de campo** · Refinar as animações e os ambientes existentes e adicionar os efeitos ausentes no recorte validado. Verificar cenas de Trick Room e dos terrenos confirmados na versão alvo.
- **RF-02 · Refinamento visual** · Revisar os efeitos existentes e os adicionados, verificando entrada, permanência, conclusão e interrupção. Registrar cena, versão e resultado observado.
- **RF-03 · Acesso ao catálogo** · Disponibilizar um botão na Pokédex que abre o catálogo de Pokémon conhecidos.
- **RF-04 · Organização regional** · Agrupar os Pokémon por região e apresentá-los em linhas, ordenados pelo ID da fonte de referência. Conferir a ordem com dados conhecidos.
- **RF-05 · Detalhe do Pokémon** · Ao selecionar um Pokémon, expandir sua apresentação na área da Pokédex e mostrar abaixo os cards associados.
- **RF-06 · Demonstração de animações** · Demonstrar nos cards as animações existentes e verificadas do Pokémon selecionado, cobrindo os recursos disponíveis na fonte validada. Conferir a correspondência entre card, movimento ou pose e recurso exibido.
- **RF-07 · Disponibilidade** · Consultar a informação sobre o Pokémon do jogador para indicar se pode ser utilizado. A fonte e o significado exato do estado dependem de confirmação.

## Qualidade e arquitetura

- **RNF-01 · Navegação** · A troca de região e de Pokémon deve ser clara e permitir retornar ao catálogo. Validar o percurso com uma pessoa representativa.
- **RNF-02 · Desempenho** · Medir o comportamento do catálogo e das cenas no ambiente alvo. O limite aceitável ainda será definido.
- **RAS-01 · Compatibilidade** · Verificar o funcionamento em Minecraft Fabric com a combinação escolhida de Cobbleverse e Cobblemon. Registrar versões e dependências.

## Regras

- **RG-01** · Ordenar pelo ID da fonte do catálogo escolhido. Definir o tratamento de formas e de Pokémon associados a mais de uma região.
- **RG-02** · Distinguir animações verificadas de recursos indisponíveis ou previstos. A existência de um card não comprova a existência da animação.
- **RG-03** · Preservar as regras de combate existentes é a proposta inicial. Confirmar durante a revisão das cenas.

## Rastreabilidade

As jornadas estão em [casos de uso](casos-de-uso.md). A investigação das fontes e da integração está em [arquitetura](../arquitetura/arquitetura-da-extensao.md).
