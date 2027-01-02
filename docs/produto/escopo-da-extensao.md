# Escopo do ArceusLab - Coliseu

ArceusLab - Coliseu é o nome do projeto. O endereço do repositório usa ArceusLab-Coliseu.

## Objetivo

Aprimorar os efeitos de campo no Cobbleverse para Minecraft Fabric e permitir que o jogador consulte Pokémon e demonstre suas animações existentes na Pokédex.

## MVP informado

### Efeitos e ambientes de combate

Revisar as implementações existentes dos ataques de efeito de ambiente, refinar as cenas e transições e adicionar os efeitos ausentes no recorte validado. Os exemplos informados incluem Trick Room e os terrenos de grama, elétrico, de água e psíquico. A correspondência de cada exemplo com os efeitos disponíveis na versão alvo será verificada.

### Catálogo da Pokédex

Adicionar um botão que abre o catálogo de Pokémon conhecidos. Organizar a navegação por regiões, como Kanto, com os Pokémon em linhas e ordenados pelo ID do catálogo de referência. Ao selecionar um Pokémon, expandir sua apresentação na área da Pokédex e mostrar abaixo os cards.

Os cards devem demonstrar as animações existentes no Cobbleverse que puderem ser reaproveitadas. Mapear espécie, forma, movimento e recurso de animação antes de apresentar um recurso como disponível. A informação sobre quais Pokémon o jogador possui ou pode utilizar depende de verificação na fonte do modpack.

## Limites

- A cobertura do catálogo depende da fonte de Pokémon conhecida e validada.
- A produção de todas as animações específicas de cada ataque e Pokémon fica para entregas futuras.
- Recursos ausentes devem ser identificados como indisponíveis.
- A proposta inicial preserva as regras e o dano do combate.
- A licença, a distribuição e o suporte a multiplayer precisam de decisão.

## Decisões pendentes

- Confirmar a combinação exata de versões e o recorte dos efeitos a adicionar.
- Revisar em jogo as cenas existentes e definir os efeitos aceitos.
- Confirmar a fonte de IDs, regiões, formas e disponibilidade para o jogador.
- Verificar os direitos de reutilização e o modo de demonstrar as animações no catálogo.
- Definir limites de desempenho e a abrangência da validação.

## Responsabilidades

Pedro organiza as demandas e a revisão técnica. Gabriel Jorge é o responsável pelo projeto e idealizador. Gabriel e Antônio atuam como desenvolvedores.
