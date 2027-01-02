# <img src="docs/assets/arceus.png" width="30" height="40" align="top" alt="Arceus"> ArceusLab - Coliseu

<!-- Imagem de Arceus adaptada de https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/493.png -->

**Mod proposto para Minecraft Java com Fabric e Cobbleverse.**

Refinamento de efeitos de campo em batalhas e catálogo de animações integrado à Pokédex.

[![Status](https://img.shields.io/badge/status-planejamento-orange?style=for-the-badge)](docs/planejamento/plano-de-entregas.md)
[![Minecraft](https://img.shields.io/badge/Minecraft-Java-4c8c2b?style=for-the-badge)](docs/arquitetura/arquitetura-da-extensao.md)
[![Fabric](https://img.shields.io/badge/alvo-Fabric-cc9b54?style=for-the-badge)](https://fabricmc.net/)
[![Cobbleverse](https://img.shields.io/badge/alvo-Cobbleverse-5468b0?style=for-the-badge)](docs/produto/escopo-da-extensao.md)
[![CI](https://github.com/PHnsilva/ArceusLab-Coliseu/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/PHnsilva/ArceusLab-Coliseu/actions/workflows/ci.yml)

---

## 📚 Índice

- [Status do projeto](#status-do-projeto)
- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades do MVP](#funcionalidades-do-mvp)
- [Planejamento do MVP](#planejamento-do-mvp)
- [Componentes previstos](#componentes-previstos)
- [Tecnologias](#tecnologias)
- [Arquitetura e implantação](#arquitetura-e-implantação)
- [Execução local](#execução-local)
- [Build e testes](#build-e-testes)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Documentação](#documentação)
- [Notas e limitações](#notas-e-limitações)
- [Contribuição e revisão](#-contribuição-e-revisão)
- [Equipe](#equipe)
- [Licença](#-licença)

---

## Status do projeto

O repositório contém a documentação do MVP, os diagramas e a validação automatizada da documentação. A implementação executável do mod e a validação dentro do jogo ainda estão pendentes.

> [!NOTE]
> Os recursos e as tecnologias descritos como previstos dependem da confirmação das versões, das permissões de uso e dos testes no jogo.

## Sobre o projeto

O **ArceusLab - Coliseu** busca melhorar a apresentação visual das batalhas no Cobbleverse. O projeto prevê o reaproveitamento e o refinamento de efeitos existentes, além de uma área na Pokédex para consultar Pokémon e demonstrar suas animações disponíveis.

O alvo é o Minecraft Java com Fabric. O Cobblemon fornece o contexto de Pokémon e de combate a integrar. O catálogo deve aproveitar os recursos da instalação alvo e indicar o que ainda estiver indisponível.

## Funcionalidades do MVP

### Efeitos de campo

- Refinar os ataques de efeito de ambiente existentes, incluindo entrada, permanência, saída e interrupção.
- Adicionar os efeitos ausentes no recorte validado.
- Avaliar Trick Room e os exemplos de terrenos de grama, elétrico, de água e psíquico na combinação alvo.
- Registrar o resultado da verificação visual e identificar recursos que ainda precisem de ajuste.

### Catálogo da Pokédex

- Abrir o catálogo por um botão na Pokédex.
- Organizar os Pokémon conhecidos por região e listar cada região em ordem de ID.
- Expandir o Pokémon selecionado na área da Pokédex e mostrar os cards de suas animações.
- Demonstrar animações existentes e investigar a fonte de disponibilidade para o jogador.

A criação de todas as animações específicas por Pokémon e ataque fica fora do MVP.

## Planejamento do MVP

| Período planejado | Entrega |
| --- | --- |
| 2 a 10 de janeiro de 2027 | Revisar, refinar e complementar os efeitos de ambiente. |
| 11 a 17 de janeiro de 2027 | Integrar o catálogo à Pokédex, demonstrar animações existentes e validar o MVP. |

A semana adicional estende o término proposto para 17 de janeiro. Consulte o [plano de entregas](docs/planejamento/plano-de-entregas.md).

## Componentes previstos

| Componente | Responsabilidade |
| --- | --- |
| Efeitos de campo | Relacionar eventos de combate às cenas e suas transições. |
| Catálogo | Organizar espécies, formas, regiões e IDs a partir de uma fonte validada. |
| Integração com a Pokédex | Abrir o catálogo, expandir a seleção e apresentar os cards. |
| Animações | Mapear recursos existentes por Pokémon, forma e movimento ou pose. |

As fronteiras de código serão definidas após a investigação dos pontos de integração.

## Tecnologias

| Tecnologia | Papel | Situação |
| --- | --- | --- |
| Minecraft Java e Fabric Loader | Ambiente do jogo e carregamento do mod | Alvo definido |
| Cobbleverse e Cobblemon | Modpack e integração com a Pokédex e os combates | Alvo definido |
| Java 21 e Fabric API | Linguagem e pontos de integração com o jogo | Base proposta |
| Mixin | Integrações específicas quando as APIs não atenderem | A avaliar |
| JSON, texturas e partículas | Metadados e recursos visuais | Base proposta |
| Gradle e Fabric Loom | Compilação e empacotamento | Ferramentas propostas |

A referência avaliada indica Minecraft 1.21.1 e Cobblemon 1.8.4. A equipe ainda precisa confirmar a combinação final de versões e dependências.

## Arquitetura e implantação

A visão proposta considera o cliente e o servidor dedicado opcional. Em jogo local, o servidor integrado executa no computador do jogador. A necessidade de instalar o mod no servidor e os eventos a sincronizar dependem de validação.

![Diagrama global de implantação proposto](docs/arquitetura/diagramas/implantacao.png)

[Abrir o diagrama em tamanho original](docs/arquitetura/diagramas/implantacao.png) · [Decisões de arquitetura](docs/arquitetura/arquitetura-da-extensao.md)

## Execução local

Ainda não há um mod executável publicado neste repositório. As instruções de instalação no jogo serão definidas junto com a primeira versão validada.

Para verificar a documentação localmente, instale Node.js 24 ou superior e execute na raiz do repositório.

```sh
node --test scripts/validar-documentacao.mjs
```

## Build e testes

- A CI executa as verificações documentais nos PRs para `main`.
- Os testes atuais verificam links locais, PDFs, imagens PNG e informações do README.
- O build do mod e os testes no Minecraft ainda dependem do código e do ambiente alvo.

> [!IMPORTANT]
> A validação documental não comprova a execução do mod no jogo.

## Estrutura do repositório

```text
.
├── .github/       # CI, revisão e modelos de issue e PR
├── .mytools/      # Modelos e registros internos das ferramentas
├── docs/
│   ├── arquitetura/   # Decisões e diagramas
│   ├── experiencia/   # Navegação e interface
│   ├── especificacao/ # Requisitos e casos de uso
│   ├── planejamento/ # Plano de entregas
│   └── produto/       # Escopo do MVP
├── scripts/       # Validação documental e contagem de contribuições
├── AGENTS.md      # Regras de trabalho
└── README.md      # Apresentação do projeto
```

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Escopo](docs/produto/escopo-da-extensao.md) | Objetivo, limites e decisões pendentes |
| [Requisitos e regras](docs/especificacao/requisitos-e-regras.md) | Comportamentos e critérios de verificação |
| [Casos de uso](docs/especificacao/casos-de-uso.md) | Jornadas do jogador |
| [Arquitetura](docs/arquitetura/arquitetura-da-extensao.md) | Tecnologias, integração e decisões |
| [Diagramas](docs/arquitetura/diagramas/diagramas.md) | Implantação e visões do MVP |
| [Experiência visual](docs/experiencia/fluxos-de-interface.md) | Navegação e cards |
| [Plano de entregas](docs/planejamento/plano-de-entregas.md) | Sequência proposta do MVP |

Os documentos em `docs` também têm versões em PDF.

## Notas e limitações

- A combinação final de versões e a compatibilidade em jogo seguem em avaliação.
- A fonte de IDs, regiões, formas e disponibilidade do jogador precisa ser confirmada.
- APIs externas, como PokéAPI, são candidatas a complementar metadados. A integração depende de avaliação.
- A reutilização de recursos exige verificação de autoria e permissões.
- O término está planejado para 17 de janeiro de 2027. Os critérios de desempenho ainda precisam de definição.

## 🤝 Contribuição e revisão

Somente Pedro envia branches ao repositório e abre PRs, após revisar as mudanças. Consulte [AGENTS.md](AGENTS.md) e use os [modelos de issue](.github/ISSUE_TEMPLATE/entrega.yml) e de [PR](.github/pull_request_template.md).

A proteção de `main` exige PR, conversas resolvidas e a verificação **Validar documentação**. Somente [@PHnsilva](https://github.com/PHnsilva) pode integrar PRs. O GitHub não permite aprovar o próprio PR, por isso a conta de Pedro pode integrá-lo sem essa aprovação. O CI permanece obrigatório e o envio direto à `main` é bloqueado.

Outras pessoas ainda podem abrir PRs em um repositório público. A revisão por CODEOWNERS indica Pedro para a revisão técnica. Consulte também as [contribuições no GitHub](https://github.com/PHnsilva/ArceusLab-Coliseu/graphs/contributors).

Para consultar contagens por conta, execute `node scripts/contribuicoes.mjs` com o GitHub CLI autenticado. As contagens de commits, PRs, issues e revisões são independentes.

## Equipe

<table>
  <tr>
    <td align="center" width="160"><a href="https://github.com/PHnsilva"><img src="https://github.com/PHnsilva.png?size=120" width="96" height="96" alt="Perfil de Pedro"></a><br><strong>Pedro</strong><br><a href="https://github.com/PHnsilva">@PHnsilva</a><br>Líder técnico · Tech Lead</td>
    <td align="center" width="160"><a href="https://github.com/GabrielJSV"><img src="https://github.com/GabrielJSV.png?size=120" width="96" height="96" alt="Avatar de Gabriel Jorge"></a><br><strong>Gabriel Jorge</strong><br><a href="https://github.com/GabrielJSV">@GabrielJSV</a><br>Responsável pelo projeto e idealizador</td>
    <td align="center" width="160"><a href="https://github.com/GpNonato"><img src="https://github.com/GpNonato.png?size=120" width="96" height="96" alt="Avatar de Gabriel"></a><br><strong>Gabriel</strong><br><a href="https://github.com/GpNonato">@GpNonato</a><br>Desenvolvedor</td>
    <td align="center" width="160"><strong>Antônio</strong><br>GitHub pendente<br>Desenvolvedor</td>
  </tr>
</table>

Os avatares são carregados das contas GitHub informadas. Antônio ainda não tem uma conta informada.

## 📄 Licença

A licença do novo mod e as condições de distribuição seguem em definição. Verifique os direitos dos recursos e dependências antes de reutilizá-los.
