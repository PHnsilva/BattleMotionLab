"use strict";

// Prepara a entrevista proposta e a entrada estruturada do Dodocx.
// Os detalhes técnicos são hipóteses para revisão do responsável.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const qa = [
  ["Qual problema queremos resolver?", "Melhorar as animações gerais dos ataques dos personagens e das lutas no modpack Cobbleverse do Minecraft.", "informado"],
  ["Qual é o produto esperado?", "Um mod compatível com o modpack. A distribuição e o nome definitivo ainda serão definidos.", "informado"],
  ["Quais personagens entram no primeiro recorte?", "Ainda é preciso confirmar se são Pokémon, jogadores, treinadores ou outros personagens e quais ataques priorizar.", "aberto"],
  ["O que significa melhorar a animação?", "Proposta para revisão: movimentos de ataque legíveis e transições visuais coerentes entre preparação, execução e retorno.", "proposta"],
  ["A lógica de combate deve mudar?", "Proposta para revisão: manter regras, dano e duração lógica existentes; limitar a primeira versão a efeitos visuais.", "proposta"],
  ["Qual versão e carregador serão usados?", "Confirmar a versão instalada do Cobbleverse, Minecraft e Cobblemon. Fabric é uma opção a verificar para a versão escolhida.", "aberto"],
  ["Que tecnologias devem ser adotadas?", "Nenhuma foi escolhida. Avaliar formatos de animação do Cobblemon, Blockbench e bibliotecas compatíveis antes de decidir.", "aberto"],
  ["Como validar a experiência?", "Proposta para revisão: comparar cenas controladas antes e depois, verificar transições e registrar falhas de renderização.", "proposta"],
  ["Quais restrições técnicas importam?", "Proposta para revisão: preservar compatibilidade com o modpack e medir desempenho no cliente; definir limites após conhecer o ambiente.", "proposta"],
  ["O que pode ser distribuído?", "Usar somente conteúdo próprio ou autorizado. Não redistribuir arquivos do modpack nem ativos de terceiros sem permissão.", "proposta"],
  ["Quais decisões seguem abertas?", "Definir personagens, ataques, versão alvo, suporte multiplayer, critérios visuais, orçamento e forma de distribuição.", "aberto"]
];
const requirements = [
  ["RF-01", "RF", "Melhorar a apresentação visual dos ataques no recorte de personagens a confirmar.", ["Comparar o ataque escolhido antes e depois em uma cena reproduzível."], []],
  ["RF-02", "RF", "Representar a preparação, a execução e o retorno de um ataque.", ["As três fases ficam distinguíveis na animação de referência."], ["RF-01"]],
  ["RF-03", "RF", "Integrar animações ao estado de combate suportado.", ["A animação inicia e termina nos eventos definidos para o recorte aprovado."], ["RF-02"]],
  ["RF-04", "RF", "Permitir verificar diferentes ataques no cenário de teste.", ["Cada ataque selecionado possui uma cena ou procedimento reproduzível."], ["RF-03"]],
  ["RF-05", "RF", "Preservar o comportamento visual fora do ataque.", ["Após o ataque o personagem retorna ao estado visual esperado."], ["RF-03"]],
  ["RF-06", "RF", "Disponibilizar instruções para instalar e verificar o mod na versão alvo.", ["As instruções identificam versões e dependências efetivamente verificadas."], []],
  ["RNF-01", "RNF", "Avaliar o impacto das animações no desempenho do cliente.", ["Registrar medições comparáveis e definir o limite de aceite com o responsável."], []],
  ["RNF-02", "RNF", "Evitar falhas visuais nas transições do recorte escolhido.", ["Registrar evidências de transições e falhas observadas."], ["RF-02"]],
  ["RAS-01", "RAS", "Manter compatibilidade com a combinação de versões aprovada do modpack.", ["Executar a verificação em uma instância de teste da combinação escolhida."], []],
  ["RG-01", "RG", "Preservar regras de combate existentes enquanto a proposta visual for adotada.", ["Conferir que o teste não altera dano nem regras de combate."], []]
].map(([id, category, statement, acceptance, dependsOn]) => ({
  id, category, statement, acceptance, dependsOn, sourceIds: ["SRC-02"],
  ...(category === "RG" ? { kind: "rule" } : {}),
  ...(category === "RAS" ? { architecturallySignificant: true } : {})
}));
const cases = [
  ["UC-01", "Visualizar ataque", "Jogador", ["Selecionar cenário e personagem aprovados", "Acionar ataque", "Observar preparação, execução e retorno"], ["RF-01", "RF-02", "RF-03"]],
  ["UC-02", "Verificar transição", "Testador", ["Executar ataque", "Observar retorno ao estado anterior", "Registrar evidência"], ["RF-05", "RNF-02"]],
  ["UC-03", "Comparar ataques", "Testador", ["Selecionar ataques de referência", "Executar cada cena", "Registrar diferenças"], ["RF-04"]],
  ["UC-04", "Verificar compatibilidade", "Testador", ["Preparar instância com versões aprovadas", "Carregar o mod", "Executar cenário e registrar falhas"], ["RAS-01"]],
  ["UC-05", "Medir desempenho", "Testador", ["Preparar cenário controlado", "Medir sem e com a alteração", "Registrar condições e resultados"], ["RNF-01"]],
  ["UC-06", "Instalar para teste", "Jogador", ["Consultar versões verificadas", "Instalar dependências aprovadas", "Abrir a instância de teste"], ["RF-06"]]
].map(([id, name, actor, steps, requirementIds]) => ({ id, name, actor, steps, requirementIds, sourceIds: ["SRC-02"] }));
const items = [
  ["WI-01", "Confirmar versão alvo e recorte de personagens", ["RAS-01"], []],
  ["WI-02", "Definir cenas e ataques de referência", ["RF-01", "RF-04"], ["WI-01"]],
  ["WI-03", "Investigar formatos e pontos de integração", ["RAS-01", "RF-03"], ["WI-01"]],
  ["WI-04", "Revisar opções de tecnologia com o responsável", ["RAS-01"], ["WI-03"]],
  ["WI-05", "Preparar animação de referência", ["RF-01", "RF-02"], ["WI-02", "WI-04"]],
  ["WI-06", "Integrar estados visuais do ataque", ["RF-03", "RF-05"], ["WI-05"]],
  ["WI-07", "Verificar transições visuais", ["RNF-02", "RF-05"], ["WI-06"]],
  ["WI-08", "Comparar cenários de ataque", ["RF-04", "RG-01"], ["WI-06"]],
  ["WI-09", "Avaliar compatibilidade no modpack", ["RAS-01"], ["WI-06"]],
  ["WI-10", "Medir desempenho do cenário", ["RNF-01"], ["WI-06"]],
  ["WI-11", "Documentar instalação e teste", ["RF-06"], ["WI-09"]],
  ["WI-12", "Revisar evidências e limites da versão", ["RF-04", "RNF-01", "RAS-01"], ["WI-07", "WI-08", "WI-10", "WI-11"]]
].map(([id, title, requirementIds, dependsOn]) => ({ id, title, requirementIds, dependsOn, sourceIds: ["SRC-02"] }));
const input = {
  version: 1, project: { id: "battle-motion", name: "BattleMotionLab" }, revision: "r1",
  scope: "Mod para melhorar as animações de ataques dos personagens e das lutas no modpack Cobbleverse. Os detalhes abaixo são propostas de trabalho para revisão.",
  scopeSourceIds: ["SRC-01"], sources: [
    { id: "SRC-01", reference: "docs/entrevista.md#informado", revision: "r1" },
    { id: "SRC-02", reference: "docs/entrevista.md#propostas-e-perguntas", revision: "r1" },
    { id: "SRC-03", reference: "https://wiki.cobblemon.com/index.php?title=Tutorials/Animation_Replacement" },
    { id: "SRC-04", reference: "https://blockbench.net/" },
    { id: "SRC-05", reference: "https://modrinth.com/modpack/cobbleverse" }
  ],
  requirements, useCases: cases, workItems: items,
  architecture: [
    { id: "ADR-01", kind: "decision", status: "proposed", statement: "Avaliar recursos de animação do Cobblemon e um mod de integração antes de escolher o mecanismo.", rationale: "A escolha depende da versão e dos eventos disponíveis.", requirementIds: ["RAS-01", "RF-03"], sourceIds: ["SRC-02", "SRC-03"] },
    { id: "AR-01", kind: "architecture", status: "proposed", statement: "Separar a definição das animações da integração com os estados de combate.", requirementIds: ["RF-02", "RF-03"], sourceIds: ["SRC-02"] }
  ],
  uiFlows: [],
  openQuestions: qa.filter(x => x[2] === "aberto").map(([question], i) => ({ id: "Q-0" + (i + 1), question, sourceIds: ["SRC-02"] })),
  formats: ["md", "pdf"], documents: ["readme", "visao", "escopo", "especificacao", "requisitos-funcionais", "requisitos-nao-funcionais", "ras", "regras-de-negocio", "casos-de-uso", "arquitetura", "decisoes", "planejamento", "itens-de-trabalho", "pendencias"].map(template => ({ template }))
};
const interview = "# Entrevista de escopo\n\n## Informado\n\n" +
  qa.filter(x => x[2] === "informado").map(([q, a]) => "**" + q + "** " + a).join("\n\n") +
  "\n\n## Propostas e perguntas\n\n" +
  qa.filter(x => x[2] !== "informado").map(([q, a, status]) => "**" + q + "** (" + status + ") " + a).join("\n\n") + "\n";
for (const dir of ["docs", "entradas"]) fs.mkdirSync(path.join(root, dir), { recursive: true });
for (const [file, content] of [
  ["docs/entrevista.md", interview],
  ["entradas/entrevista.json", JSON.stringify({ version: 1, questions: qa.map(([question, answer, status]) => ({ question, answer, status })) }, null, 2) + "\n"],
  ["entradas/dodocx.json", JSON.stringify(input, null, 2) + "\n"]
]) fs.writeFileSync(path.join(root, file), content, { flag: "wx" });
