# ArceusLab - Coliseu

**Mod proposto para Minecraft Java com Fabric e Cobbleverse.**

ArceusLab - Coliseu é o projeto de efeitos de campo e catálogo de animações para Cobbleverse. O endereço do repositório usa ArceusLab-Coliseu.

O objetivo é refinar os efeitos visuais de campo nas batalhas e permitir que o jogador veja animações existentes em um catálogo integrado à Pokédex.

[Escopo](docs/produto/escopo-da-extensao.md) · [Tecnologias e arquitetura](docs/arquitetura/arquitetura-da-extensao.md) · [Implantação global](docs/arquitetura/diagramas/implantacao.png) · [Plano do MVP](docs/planejamento/plano-de-entregas.md)

## Estado atual

Este repositório contém a documentação e as verificações de revisão. O código executável do mod e os testes no jogo ainda precisam ser incorporados e validados. A combinação de versões e a autorização de reutilização dos recursos seguem em avaliação.

## MVP

- **Efeitos de campo** — revisar e refinar cenas existentes, incluindo os exemplos informados de Trick Room e terrenos de grama, elétrico, de água e psíquico. A cobertura depende da validação no jogo.
- **Catálogo da Pokédex** — abrir por um botão, navegar por regiões e listar os Pokémon por ID. Ao selecionar um Pokémon, expandir sua apresentação e exibir cards que demonstram as animações existentes e verificadas.
- **Disponibilidade** — investigar a fonte do modpack para indicar quais Pokémon o jogador pode utilizar.

Criar todas as animações específicas por Pokémon e ataque fica fora do MVP.

## Tecnologias

| Tecnologia | Papel | Estado |
| --- | --- | --- |
| Minecraft Java e Fabric Loader | Ambiente do jogo e carregamento do mod | Alvo definido, versões a confirmar |
| Cobbleverse e Cobblemon | Modpack e integração com a Pokédex e os combates | Alvo definido, versões a confirmar |
| Java 21 e Fabric API | Linguagem e integração com o jogo | Base proposta a partir da referência |
| Mixin e recursos JSON | Pontos de integração e recursos visuais | Uso a avaliar na implementação |
| Gradle e Fabric Loom | Build e empacotamento do mod | Ferramentas propostas |

A referência consultada usa Minecraft 1.21.1 e Cobblemon 1.8.4. A equipe precisa confirmar a combinação alvo e as dependências antes de fixar versões.

## Implantação

A visão mostra o cliente e o servidor dedicado opcional. Em jogo local, o servidor integrado executa no computador do jogador. A topologia e a sincronização ainda serão validadas.

![Diagrama global de implantação proposto](docs/arquitetura/diagramas/implantacao.png)

[Abrir o diagrama em tamanho original](docs/arquitetura/diagramas/implantacao.png)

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

Os documentos em `docs` têm versões em Markdown e PDF.

## Desenvolvimento

Para validar a documentação, use Node.js 24 ou superior.

```sh
node --test scripts/validar-documentacao.mjs
```

Os PRs para `main` executam a validação documental. A compilação e os testes do mod serão definidos quando houver código e ambiente alvo. Somente Pedro envia branches ao repositório e abre PRs, após revisar as mudanças. Consulte [AGENTS.md](AGENTS.md).

A proteção de `main` exige PR, conversas resolvidas e a verificação **Validar documentação**. Somente a conta [@PHnsilva](https://github.com/PHnsilva) pode integrar PRs. A revisão técnica usa CODEOWNERS quando presente na branch principal. A conta de Pedro está dispensada da exigência de aprovação ao integrar um PR, inclusive o próprio. O GitHub não permite aprovar o próprio PR. O CI continua obrigatório e o envio direto à `main` é bloqueado. Em um repositório público, outras pessoas ainda podem abrir PRs.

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

## Contribuições

- [Contribuidores no GitHub](https://github.com/PHnsilva/ArceusLab-Coliseu/graphs/contributors) mostra os commits na branch padrão.
- [Issues](https://github.com/PHnsilva/ArceusLab-Coliseu/issues) e [pull requests](https://github.com/PHnsilva/ArceusLab-Coliseu/pulls) registram as demandas e revisões.
- Para contar commits, PRs, issues criadas e revisões por conta, execute `node scripts/contribuicoes.mjs` com o GitHub CLI autenticado. As contagens são independentes e não medem qualidade ou esforço.

## Licenças e distribuição

A licença do novo mod e as condições de distribuição seguem em definição. Verifique as permissões dos recursos do jogo e das dependências antes de reutilizá-los.
