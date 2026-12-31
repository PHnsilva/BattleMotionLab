# Planejamento

Projeto BattleMotionLab · battle-motion

Revisão r1

## Itens de trabalho

### WI-01

Título

Confirmar versão alvo e recorte de personagens

Requisitos

- RAS-01

Fontes SRC-02

### WI-02

Título

Definir cenas e ataques de referência

Requisitos

- RF-01
- RF-04

Depende de

- WI-01

Fontes SRC-02

### WI-03

Título

Investigar formatos e pontos de integração

Requisitos

- RAS-01
- RF-03

Depende de

- WI-01

Fontes SRC-02

### WI-04

Título

Revisar opções de tecnologia com o responsável

Requisitos

- RAS-01

Depende de

- WI-03

Fontes SRC-02

### WI-05

Título

Preparar animação de referência

Requisitos

- RF-01
- RF-02

Depende de

- WI-02
- WI-04

Fontes SRC-02

### WI-06

Título

Integrar estados visuais do ataque

Requisitos

- RF-03
- RF-05

Depende de

- WI-05

Fontes SRC-02

### WI-07

Título

Verificar transições visuais

Requisitos

- RNF-02
- RF-05

Depende de

- WI-06

Fontes SRC-02

### WI-08

Título

Comparar cenários de ataque

Requisitos

- RF-04
- RG-01

Depende de

- WI-06

Fontes SRC-02

### WI-09

Título

Avaliar compatibilidade no modpack

Requisitos

- RAS-01

Depende de

- WI-06

Fontes SRC-02

### WI-10

Título

Medir desempenho do cenário

Requisitos

- RNF-01

Depende de

- WI-06

Fontes SRC-02

### WI-11

Título

Documentar instalação e teste

Requisitos

- RF-06

Depende de

- WI-09

Fontes SRC-02

### WI-12

Título

Revisar evidências e limites da versão

Requisitos

- RF-04
- RNF-01
- RAS-01

Depende de

- WI-07
- WI-08
- WI-10
- WI-11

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

## Fontes

- SRC-02 · docs/entrevista.md#propostas-e-perguntas · revisão r1

## Detalhamento de planejamento

<!-- dodocx:begin planning sha256=5f5fbee8525b40c0a62e678f084a6fb48a552aa354366d6e10de7cbcf183596b -->
<!-- dodocx:item eyJpZCI6IlBMLTAxIiwia2luZCI6InBsYW5uaW5nIiwidGl0bGUiOiJQbGFuZWphbWVudG8iLCJyZXZpc2lvbiI6InIxIiwib3JkZXIiOjAsInNvdXJjZUlkcyI6W10sInJlc3VsdCI6InJlc3VsdGFkby1wbGFuZWphbWVudG8uanNvbiIsInJlc3VsdFNoYTI1NiI6Ijk2NjE1MGZiZDIyZjc2ZjU1NmI4MzY0MjUxZWE2NDExZDZkNzA5Mjc3Zjk2YmNkOTBhMTBmMmE0MTdjOTIwN2QiLCJvdXRwdXRzIjpbeyJraW5kIjoid29yay1wbGFuIiwicGF0aCI6ImRvY3MvcGxhbmVqYW1lbnRvL3BsYW5vLmpzb24iLCJzaGEyNTYiOiI0ZjliMDJiMDY3MGU5OGQ4MjMwMTdkNDA3MzY3ZjUxYjM0ZjVlMzI4NzZiNjY4MGQ4MmFlMWE2ZWQ4MWZhMWI1In0seyJraW5kIjoid29yay1yZXN1bHQiLCJwYXRoIjoiZG9jcy9wbGFuZWphbWVudG8vcmVzdWx0YWRvLmpzb24iLCJzaGEyNTYiOiJmNjMxYTU0NzlhYTFkY2FjYmE3ZTg1NmVhYzZkZTc4ZDliYzUwNTE3MWRiMjY1NzFmMGZhYmQ5NTE4YWUzMjIyIn1dLCJkZXRhaWxzIjpbeyJpZCI6IldJLTAxIiwidGl0bGUiOiJDb25maXJtYXIgdmVyc8OjbyBhbHZvIGUgcmVjb3J0ZSBkZSBwZXJzb25hZ2VucyIsInJlZmVyZW5jZXMiOltdLCJ1cmwiOiJodHRwczovL2dpdGh1Yi5jb20vUEhuc2lsdmEvQmF0dGxlTW90aW9uTGFiL2lzc3Vlcy8xIn0seyJpZCI6IldJLTAyIiwidGl0bGUiOiJEZWZpbmlyIGNlbmFzIGUgYXRhcXVlcyBkZSByZWZlcsOqbmNpYSIsInJlZmVyZW5jZXMiOlsiV0ktMDEiXSwidXJsIjoiaHR0cHM6Ly9naXRodWIuY29tL1BIbnNpbHZhL0JhdHRsZU1vdGlvbkxhYi9pc3N1ZXMvMiJ9LHsiaWQiOiJXSS0wMyIsInRpdGxlIjoiSW52ZXN0aWdhciBmb3JtYXRvcyBlIHBvbnRvcyBkZSBpbnRlZ3Jhw6fDo28iLCJyZWZlcmVuY2VzIjpbIldJLTAxIl0sInVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9QSG5zaWx2YS9CYXR0bGVNb3Rpb25MYWIvaXNzdWVzLzMifSx7ImlkIjoiV0ktMDQiLCJ0aXRsZSI6IlJldmlzYXIgb3DDp8O1ZXMgZGUgdGVjbm9sb2dpYSBjb20gbyByZXNwb25zw6F2ZWwiLCJyZWZlcmVuY2VzIjpbIldJLTAzIl0sInVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9QSG5zaWx2YS9CYXR0bGVNb3Rpb25MYWIvaXNzdWVzLzQifSx7ImlkIjoiV0ktMDUiLCJ0aXRsZSI6IlByZXBhcmFyIGFuaW1hw6fDo28gZGUgcmVmZXLDqm5jaWEiLCJyZWZlcmVuY2VzIjpbIldJLTAyIiwiV0ktMDQiXSwidXJsIjoiaHR0cHM6Ly9naXRodWIuY29tL1BIbnNpbHZhL0JhdHRsZU1vdGlvbkxhYi9pc3N1ZXMvNSJ9LHsiaWQiOiJXSS0wNiIsInRpdGxlIjoiSW50ZWdyYXIgZXN0YWRvcyB2aXN1YWlzIGRvIGF0YXF1ZSIsInJlZmVyZW5jZXMiOlsiV0ktMDUiXSwidXJsIjoiaHR0cHM6Ly9naXRodWIuY29tL1BIbnNpbHZhL0JhdHRsZU1vdGlvbkxhYi9pc3N1ZXMvNiJ9LHsiaWQiOiJXSS0wNyIsInRpdGxlIjoiVmVyaWZpY2FyIHRyYW5zacOnw7VlcyB2aXN1YWlzIiwicmVmZXJlbmNlcyI6WyJXSS0wNiIsIldJLTA1Il0sInVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9QSG5zaWx2YS9CYXR0bGVNb3Rpb25MYWIvaXNzdWVzLzcifSx7ImlkIjoiV0ktMDgiLCJ0aXRsZSI6IkNvbXBhcmFyIGNlbsOhcmlvcyBkZSBhdGFxdWUiLCJyZWZlcmVuY2VzIjpbIldJLTA2Il0sInVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9QSG5zaWx2YS9CYXR0bGVNb3Rpb25MYWIvaXNzdWVzLzgifSx7ImlkIjoiV0ktMDkiLCJ0aXRsZSI6IkF2YWxpYXIgY29tcGF0aWJpbGlkYWRlIG5vIG1vZHBhY2siLCJyZWZlcmVuY2VzIjpbIldJLTA2Il0sInVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9QSG5zaWx2YS9CYXR0bGVNb3Rpb25MYWIvaXNzdWVzLzkifSx7ImlkIjoiV0ktMTAiLCJ0aXRsZSI6Ik1lZGlyIGRlc2VtcGVuaG8gZG8gY2Vuw6FyaW8iLCJyZWZlcmVuY2VzIjpbIldJLTA2Il0sInVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9QSG5zaWx2YS9CYXR0bGVNb3Rpb25MYWIvaXNzdWVzLzEwIn0seyJpZCI6IldJLTExIiwidGl0bGUiOiJEb2N1bWVudGFyIGluc3RhbGHDp8OjbyBlIHRlc3RlIiwicmVmZXJlbmNlcyI6WyJXSS0wOSJdLCJ1cmwiOiJodHRwczovL2dpdGh1Yi5jb20vUEhuc2lsdmEvQmF0dGxlTW90aW9uTGFiL2lzc3Vlcy8xMSJ9LHsiaWQiOiJXSS0xMiIsInRpdGxlIjoiUmV2aXNhciBldmlkw6puY2lhcyBlIGxpbWl0ZXMgZGEgdmVyc8OjbyIsInJlZmVyZW5jZXMiOlsiV0ktMDciLCJXSS0wOCIsIldJLTEwIiwiV0ktMTEiXSwidXJsIjoiaHR0cHM6Ly9naXRodWIuY29tL1BIbnNpbHZhL0JhdHRsZU1vdGlvbkxhYi9pc3N1ZXMvMTIifV19 -->
- **PL-01 · Planejamento** · r1 · [work-plan](../planejamento/plano.json) · [work-result](../planejamento/resultado.json)
  - WI-01 · Confirmar versão alvo e recorte de personagens · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/1)
  - WI-02 · Definir cenas e ataques de referência · Depende de WI-01 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/2)
  - WI-03 · Investigar formatos e pontos de integração · Depende de WI-01 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/3)
  - WI-04 · Revisar opções de tecnologia com o responsável · Depende de WI-03 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/4)
  - WI-05 · Preparar animação de referência · Depende de WI-02, WI-04 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/5)
  - WI-06 · Integrar estados visuais do ataque · Depende de WI-05 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/6)
  - WI-07 · Verificar transições visuais · Depende de WI-06, WI-05 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/7)
  - WI-08 · Comparar cenários de ataque · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/8)
  - WI-09 · Avaliar compatibilidade no modpack · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/9)
  - WI-10 · Medir desempenho do cenário · Depende de WI-06 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/10)
  - WI-11 · Documentar instalação e teste · Depende de WI-09 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/11)
  - WI-12 · Revisar evidências e limites da versão · Depende de WI-07, WI-08, WI-10, WI-11 · [Issue](https://github.com/PHnsilva/BattleMotionLab/issues/12)
<!-- dodocx:end planning -->
