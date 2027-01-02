# Arquitetura da extensão

## Estado da decisão

Fabric é a plataforma indicada para o projeto. A combinação exata de Minecraft, Cobblemon, Cobbleverse e dependências precisa de confirmação. Há material de efeitos preparado para avaliação. A execução e a compatibilidade no jogo ainda precisam ser verificadas.

## Tecnologias e ambiente de execução

A implantação proposta usa o ambiente do próprio jogo. Em partida local, cliente e servidor integrado executam no computador do jogador. Em multiplayer, o servidor dedicado é um ambiente opcional. A necessidade de instalar o mod no servidor e os eventos a sincronizar dependem da validação de cada efeito.

| Tecnologia | Uso e justificativa | Situação |
| --- | --- | --- |
| Minecraft Java e Fabric Loader | Executam o jogo e carregam o mod na plataforma escolhida. | Alvo definido |
| Cobbleverse e Cobblemon | O modpack é o ambiente alvo. Cobblemon oferece a Pokédex e o contexto de combate a integrar. | Alvo definido |
| Java 21 e Fabric API | Java atende à base Minecraft 1.21.1 em avaliação. Fabric API oferece pontos de integração com o jogo. | Base proposta |
| Mixin | Permite integrar pontos específicos do jogo quando as APIs disponíveis não cobrirem a necessidade. | Avaliar cada integração |
| JSON, texturas e partículas | Representam metadados e recursos visuais carregados pelo jogo. | Base proposta |
| Gradle e Fabric Loom | Organizam a compilação, os mapeamentos e o empacotamento do mod. | Build proposto |

A referência indica Minecraft 1.21.1 e Cobblemon 1.8.4. A combinação final de versões, os mapeamentos, os pontos de extensão e a eventual dependência de Mega Showdown precisam ser confirmados. Gradle e Loom são ferramentas de desenvolvimento e não serviços de produção.

Fontes técnicas [Fabric Loom](https://docs.fabricmc.net/develop/loom/) · [Java 21 no Minecraft](https://fabricmc.net/2024/04/19/1205.html) · [Cobblemon](https://wiki.cobblemon.com/index.php/Guides/Installation) · [Recursos do Cobblemon](https://wiki.cobblemon.com/index.php?title=Tutorials/Creating_A_Custom_Pokemon).

## Implantação global

O [diagrama de implantação](diagramas/implantacao.png) apresenta as instâncias propostas no cliente e no servidor dedicado opcional. O servidor integrado permanece no computador do jogador. As setas representam relações de carregamento e conexão do jogo. A topologia deve ser validada com os pontos de integração escolhidos.

## Referência de organização

A estrutura documental foi revisada com o [Triangulum na revisão 42a9c8d7d11754849c920fd345a48081895795e5](https://github.com/PHnsilva/Triangulum/tree/42a9c8d7d11754849c920fd345a48081895795e5), usando as orientações de arquitetura e diagramas aplicáveis a um mod.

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
