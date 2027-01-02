# Coliseu Monstral

**Nome de trabalho** · Coliseu Monstral é a proposta para o projeto. BattleMotionLab permanece como nome do repositório até a decisão da equipe.

Mod proposto para o Cobbleverse em Minecraft Fabric. O MVP refina os efeitos visuais de campo e acrescenta à Pokédex um catálogo interativo que demonstra animações disponíveis.

## Estado do projeto

Há material de referência com efeitos de combate já preparados. A equipe precisa revisar as cenas e validar a integração no jogo. Este checkout contém a documentação e a configuração de revisão, sem código executável do mod.

## MVP

### Efeitos e ambientes de combate

Refinar a apresentação de efeitos que alteram o campo de batalha. Os exemplos informados incluem Trick Room e os terrenos de grama, elétrico, de água e psíquico. A seleção final depende da verificação dos efeitos disponíveis na combinação alvo.

### Catálogo da Pokédex

- Adicionar um botão na Pokédex para abrir o catálogo de Pokémon conhecidos.
- Organizar os Pokémon por região, como Kanto, em linhas ordenadas pelo ID da fonte do catálogo.
- Ao selecionar um Pokémon, expandir sua apresentação na área da Pokédex e mostrar abaixo os cards de animações.
- Reaproveitar e demonstrar nos cards as animações existentes no Cobbleverse. Identificar recursos ainda indisponíveis.
- Investigar a informação de disponibilidade do Pokémon para o jogador na fonte usada pelo modpack.

A produção de todas as animações específicas de cada ataque de cada Pokémon fica para entregas futuras.

## Planejamento

O período proposto começa em **2 de janeiro de 2027** e termina em **10 de janeiro de 2027**. A data final precisa de confirmação, pois a expressão “domingo que vem” pode indicar outra data. O [plano de entregas](docs/planejamento/plano-de-entregas.md) registra as etapas.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Escopo](docs/produto/escopo-da-extensao.md) | MVP e decisões pendentes |
| [Requisitos e regras](docs/especificacao/requisitos-e-regras.md) | Comportamentos e critérios de verificação |
| [Casos de uso](docs/especificacao/casos-de-uso.md) | Jornadas do jogador |
| [Arquitetura](docs/arquitetura/arquitetura-da-extensao.md) | Integração, fontes e decisões |
| [Diagramas](docs/arquitetura/diagramas/diagramas.md) | Interações e fluxos propostos |
| [Experiência visual](docs/experiencia/fluxos-de-interface.md) | Navegação e cards na Pokédex |
| [Plano de entregas](docs/planejamento/plano-de-entregas.md) | Sequência proposta do MVP |

Os documentos têm versões editáveis em Markdown e versões em PDF.

## Desenvolvimento e validação

Para validar a documentação, use Node.js 24 ou superior.

```sh
node --test scripts/validar-documentacao.mjs
```

Os PRs para `main` executam a validação documental quando o fluxo estiver na branch. Os testes do mod serão definidos após examinar o código e o ambiente de jogo.

Pedro organiza as demandas e revisa as mudanças. O envio de branches e a abertura de PRs são feitos por Pedro ou mediante sua autorização explícita para um PR específico. Consulte [AGENTS.md](AGENTS.md).

A proteção da `main` exige revisão, resolução de conversas e a verificação **Validar documentação**. CODEOWNERS indica Pedro para a revisão técnica quando estiver na branch principal. A conta administradora pode contornar a proteção no GitHub. A regra da equipe proíbe alterações diretas à `main`.

O GitHub permite que outras pessoas abram PRs em repositórios públicos. A abertura de PRs depende de Pedro ou de sua autorização explícita. A proteção controla a integração das mudanças.

## Equipe

<table>
  <tr>
    <td align="center" width="160"><a href="https://github.com/PHnsilva"><img src="https://github.com/PHnsilva.png?size=120" width="96" height="96" alt="Perfil de Pedro"></a><br><strong>Pedro</strong><br>Líder técnico · Tech Lead</td>
    <td align="center" width="160"><a href="https://github.com/GabrielJSV"><img src="https://github.com/GabrielJSV.png?size=120" width="96" height="96" alt="Avatar de Gabriel Jorge"></a><br><strong>Gabriel Jorge</strong><br>Responsável pelo projeto e idealizador</td>
    <td align="center" width="160"><a href="https://github.com/GpNonato"><img src="https://github.com/GpNonato.png?size=120" width="96" height="96" alt="Avatar de Gabriel"></a><br><strong>Gabriel</strong><br>Desenvolvedor</td>
    <td align="center" width="160"><strong>Antônio</strong><br>Desenvolvedor<br>Foto e conta GitHub pendentes</td>
  </tr>
</table>

Os avatares são carregados das contas GitHub informadas. Antônio ainda não tem uma conta informada.

## Contribuições

- [Contribuidores no GitHub](https://github.com/PHnsilva/BattleMotionLab/graphs/contributors) mostra os commits na branch padrão.
- [Issues](https://github.com/PHnsilva/BattleMotionLab/issues) e [pull requests](https://github.com/PHnsilva/BattleMotionLab/pulls) registram as demandas e revisões.
- Para contar commits, PRs, issues criadas e revisões por conta, execute `node scripts/contribuicoes.mjs` com o GitHub CLI autenticado. As contagens são independentes e não medem qualidade ou esforço.

## Licenças e distribuição

A licença do novo mod e as condições de distribuição seguem em definição. Verifique as permissões dos recursos do jogo e das dependências antes de reutilizá-los.
