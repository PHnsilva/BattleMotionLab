# Arquitetura da extensão

## Estado da decisão

Fabric é a plataforma indicada para o projeto. A combinação exata de Minecraft, Cobblemon, Cobbleverse e dependências precisa de confirmação. Há material de efeitos preparado para avaliação. A execução e a compatibilidade no jogo ainda precisam ser verificadas.

## Responsabilidades propostas

- **Efeitos de campo** · Relacionar os eventos de combate às animações, ambientes e transições selecionados.
- **Catálogo** · Organizar Pokémon por região e ID a partir de uma fonte validada.
- **Integração com a Pokédex** · Abrir o catálogo, expandir o detalhe e apresentar os cards.
- **Animações** · Mapear recursos existentes por Pokémon, forma e movimento ou pose, permitindo sua demonstração no catálogo.

A separação permite verificar a navegação e os dados enquanto os recursos de animação são refinados. As fronteiras de código serão definidas após examinar a integração existente.

## ADR-01 · Fonte dos dados do catálogo

**Estado** · Em avaliação.

A primeira opção é investigar os dados disponibilizados pelo Cobblemon e pelo Cobbleverse na instalação alvo. A [documentação da Pokédex do Cobblemon](https://wiki.cobblemon.com/index.php/Pok%C3%A9dex) descreve organização por região e informações de Pokémon.

A [PokéAPI](https://pokeapi.org/) oferece dados de espécies, regiões e movimentos. Sua utilidade como fonte complementar depende de correspondência de IDs, licença, disponibilidade e funcionamento offline. Ela não comprova quais Pokémon o jogador possui nem fornece, por si só, os recursos 3D do mod.

**Decisão** · Confirmar a fonte local antes de adotar uma API externa. Avaliar manutenção, cache, privacidade e comportamento sem conexão.

## ADR-02 · Integração de animações

**Estado** · Em avaliação.

Verificar os recursos existentes e os pontos de extensão da versão alvo. A documentação de [substituição de animações](https://wiki.cobblemon.com/index.php?title=Tutorials/Animation_Replacement) e do [Poser](https://wiki.cobblemon.com/index.php?title=Poser) orienta a investigação.

**Decisão** · Mapear a origem e as permissões dos recursos. Validar uma cena de campo e a demonstração de uma animação existente em um card antes de escolher a integração definitiva. Avaliar ferramentas e dependências conforme a necessidade comprovada.

Consulte os [diagramas](diagramas/diagramas.md) para os fluxos propostos.
