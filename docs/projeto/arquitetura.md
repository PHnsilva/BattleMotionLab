# Arquitetura

Projeto BattleMotionLab · battle-motion

Revisão r1

### ADR-01

Tipo Decisão

Fato

Avaliar recursos de animação do Cobblemon e um mod de integração antes de escolher o mecanismo.

Estado

proposed

Justificativa

A escolha depende da versão e dos eventos disponíveis.

Requisitos

- RAS-01
- RF-03

Fontes SRC-02, SRC-03

### AR-01

Tipo Arquitetura

Fato

Separar a definição das animações da integração com os estados de combate.

Estado

proposed

Requisitos

- RF-02
- RF-03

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
- SRC-03 · https://wiki.cobblemon.com/index.php?title=Tutorials/Animation_Replacement

## Diagramas

<!-- dodocx:begin diagrams sha256=2322efb5d97d5c858f8042714793e544d0a2011c802d8f42c04b7dd5cee7eeee -->
<!-- dodocx:item eyJpZCI6IkRHLTAxIiwia2luZCI6ImRpYWdyYW1zIiwidGl0bGUiOiJDYXNvcyBkZSB1c28iLCJyZXZpc2lvbiI6InIxIiwib3JkZXIiOjAsInNvdXJjZUlkcyI6W10sInJlc3VsdCI6InJlc3VsdGFkby1kaWFncmFtYXMuanNvbiIsInJlc3VsdFNoYTI1NiI6IjJlNDE2Y2Y4ZjZiODhjNzYzZGFjNDMwZjkzY2QwZDE5ZTdkODJkZmE1MGEwZjJlYTU0ZWQ1MGNiYjBmOTQ3ZGIiLCJvdXRwdXRzIjpbeyJraW5kIjoiZGlhZ3JhbS1zb3VyY2UiLCJwYXRoIjoiZG9jcy9kaWFncmFtYXMvY2Fzb3MuanNvbiIsInNoYTI1NiI6ImFiYWYwMjBjZjQwMDE3NTg1OWU5ZDVhMzI2YWFmNTRmNzdmZTEzY2M1M2M1MDRkNzlmMDc4ZjY4YTU3ZDA1MWEifSx7ImtpbmQiOiJkaWFncmFtLWltYWdlIiwicGF0aCI6ImRvY3MvZGlhZ3JhbWFzL2Nhc29zLnBuZyIsInNoYTI1NiI6ImMwNDZiODg4MWM2MDBiNGIxOTU5OGQ4Y2JhMWYwNWJmZTAyMGQxODc5YWYzNzRkNjgyNjIyYTI5MmQwNWVmMmUifSx7ImtpbmQiOiJkaWFncmFtLXRyYWNlIiwicGF0aCI6ImRvY3MvZGlhZ3JhbWFzL2Nhc29zLnRyYWNlLmpzb24iLCJzaGEyNTYiOiI5ZjRmN2YxY2YyMmYzNzRhNTljMTZjOTgxMTYyZDE2YzlmZDhlNjk2NzNhZTkxZGNjOGZhOTg4ODVmYWEzNWYzIn1dLCJkZXRhaWxzIjpbXSwiY29udGV4dERvY3VtZW50Ijp7InBhdGgiOiJkb2NzL2RpYWdyYW1hcy9jYXNvcy5tZCIsInNoYTI1NiI6Ijk1YzVlNGRiNzdhMzM2MjM0NmVjODkxNjdmNjEyZmJjNjg3NGY2N2NhZmY4YzMyYWM1OTM1ZTcyZWVmMWIxNDciLCJtYXJrZG93biI6IiMgQmF0dGxlTW90aW9uTGFiXG5cbk5vdGHDp8OjbyDCtyBDYXNvcyBkZSB1c28gVU1MXG5DYXTDoWxvZ28gwrcgNjA4NjYzYzViMTI1NjcwODY1ZmZjM2RmMGU5YjRmNDY4MjVjNTE3MDRjNzcwOTg5NTYzYmZhOGQ3MDExZWEzNlxuXG5Qcm9qZXRvIMK3IEJhdHRsZU1vdGlvbkxhYiAoYmF0dGxlLW1vdGlvbilcblxuUmV2aXPDo28gZGEgcmVmZXLDqm5jaWEgwrcgcjFcblxuU2lzdGVtYSDCtyBNb2QgZGUgYW5pbWHDp8O1ZXMgZGUgY29tYmF0ZVxuXG4jIyBHcnVwb3MgZSBtw7NkdWxvc1xuXG5Ow6NvIGluZm9ybWFkby5cblxuIyMgRWxlbWVudG9zIGUgcmVzcG9uc2FiaWxpZGFkZXNcblxuLSBqb2dhZG9yIMK3IEpvZ2Fkb3IgwrcgYXRvclxuLSB0ZXN0YWRvciDCtyBUZXN0YWRvciDCtyBhdG9yXG4tIFVDLTAxIMK3IFZpc3VhbGl6YXIgYXRhcXVlIMK3IGNhc28gZGUgdXNvIMK3IHJlcXVpc2l0byBSRi0wMSDCtyByZXF1aXNpdG8gUkYtMDIgwrcgcmVxdWlzaXRvIFJGLTAzXG4tIFVDLTAyIMK3IFZlcmlmaWNhciB0cmFuc2nDp8OjbyDCtyBjYXNvIGRlIHVzbyDCtyByZXF1aXNpdG8gUkYtMDUgwrcgcmVxdWlzaXRvIFJORi0wMlxuLSBVQy0wMyDCtyBDb21wYXJhciBhdGFxdWVzIMK3IGNhc28gZGUgdXNvIMK3IHJlcXVpc2l0byBSRi0wNFxuLSBVQy0wNCDCtyBWZXJpZmljYXIgY29tcGF0aWJpbGlkYWRlIMK3IGNhc28gZGUgdXNvIMK3IHJlcXVpc2l0byBSQVMtMDFcbi0gVUMtMDUgwrcgTWVkaXIgZGVzZW1wZW5obyDCtyBjYXNvIGRlIHVzbyDCtyByZXF1aXNpdG8gUk5GLTAxXG4tIFVDLTA2IMK3IEluc3RhbGFyIHBhcmEgdGVzdGUgwrcgY2FzbyBkZSB1c28gwrcgcmVxdWlzaXRvIFJGLTA2XG5cbiMjIFJlbGHDp8O1ZXNcblxuLSBlZGdlXFxfYzU1MWE0MjIxZGZkYzBjZGM2IMK3IEpvZ2Fkb3Ig4oaSIFZpc3VhbGl6YXIgYXRhcXVlIMK3IGFzc29jaWF0aW9uXG4tIGVkZ2VcXF81NzY5ODg0NzYxYjYwYjUzY2IgwrcgVGVzdGFkb3Ig4oaSIFZlcmlmaWNhciB0cmFuc2nDp8OjbyDCtyBhc3NvY2lhdGlvblxuLSBlZGdlXFxfYmZlYWU4MjE5MzRhNDA3YzJkIMK3IFRlc3RhZG9yIOKGkiBDb21wYXJhciBhdGFxdWVzIMK3IGFzc29jaWF0aW9uXG4tIGVkZ2VcXF82ZDk1YjAyZTkxOTNmMWFlMjYgwrcgVGVzdGFkb3Ig4oaSIFZlcmlmaWNhciBjb21wYXRpYmlsaWRhZGUgwrcgYXNzb2NpYXRpb25cbi0gZWRnZVxcXzM0YmQ2NGRkNDY0OWVmZmU0ZSDCtyBUZXN0YWRvciDihpIgTWVkaXIgZGVzZW1wZW5obyDCtyBhc3NvY2lhdGlvblxuLSBlZGdlXFxfN2E0MTdjNmFhZDBhZmE1YmQ4IMK3IEpvZ2Fkb3Ig4oaSIEluc3RhbGFyIHBhcmEgdGVzdGUgwrcgYXNzb2NpYXRpb25cblxuIyMgRGVjaXPDtWVzIGUgYWx0ZXJuYXRpdmFzXG5cbk7Do28gaW5mb3JtYWRvLlxuXG4jIyBGYXRvcyBkYSBwYXNzYWdlbVxuXG4tIFJGLTAxIMK3IE1lbGhvcmFyIGEgYXByZXNlbnRhw6fDo28gdmlzdWFsIGRvcyBhdGFxdWVzIG5vIHJlY29ydGUgZGUgcGVyc29uYWdlbnMgYSBjb25maXJtYXIuXG4tIFJGLTAyIMK3IFJlcHJlc2VudGFyIGEgcHJlcGFyYcOnw6NvLCBhIGV4ZWN1w6fDo28gZSBvIHJldG9ybm8gZGUgdW0gYXRhcXVlLlxuLSBSRi0wMyDCtyBJbnRlZ3JhciBhbmltYcOnw7VlcyBhbyBlc3RhZG8gZGUgY29tYmF0ZSBzdXBvcnRhZG8uXG4tIFJGLTA0IMK3IFBlcm1pdGlyIHZlcmlmaWNhciBkaWZlcmVudGVzIGF0YXF1ZXMgbm8gY2Vuw6FyaW8gZGUgdGVzdGUuXG4tIFJGLTA1IMK3IFByZXNlcnZhciBvIGNvbXBvcnRhbWVudG8gdmlzdWFsIGZvcmEgZG8gYXRhcXVlLlxuLSBSRi0wNiDCtyBEaXNwb25pYmlsaXphciBpbnN0cnXDp8O1ZXMgcGFyYSBpbnN0YWxhciBlIHZlcmlmaWNhciBvIG1vZCBuYSB2ZXJzw6NvIGFsdm8uXG4tIFJORi0wMSDCtyBBdmFsaWFyIG8gaW1wYWN0byBkYXMgYW5pbWHDp8O1ZXMgbm8gZGVzZW1wZW5obyBkbyBjbGllbnRlLlxuLSBSTkYtMDIgwrcgRXZpdGFyIGZhbGhhcyB2aXN1YWlzIG5hcyB0cmFuc2nDp8O1ZXMgZG8gcmVjb3J0ZSBlc2NvbGhpZG8uXG4tIFJBUy0wMSDCtyBNYW50ZXIgY29tcGF0aWJpbGlkYWRlIGNvbSBhIGNvbWJpbmHDp8OjbyBkZSB2ZXJzw7VlcyBhcHJvdmFkYSBkbyBtb2RwYWNrLlxuLSBVQy0wMSDCtyBWaXN1YWxpemFyIGF0YXF1ZVxuLSBVQy0wMiDCtyBWZXJpZmljYXIgdHJhbnNpw6fDo29cbi0gVUMtMDMgwrcgQ29tcGFyYXIgYXRhcXVlc1xuLSBVQy0wNCDCtyBWZXJpZmljYXIgY29tcGF0aWJpbGlkYWRlXG4tIFVDLTA1IMK3IE1lZGlyIGRlc2VtcGVuaG9cbi0gVUMtMDYgwrcgSW5zdGFsYXIgcGFyYSB0ZXN0ZVxuXG4jIyBGb250ZXNcblxuLSBTUkMtMDIgwrcgZG9jcy9lbnRyZXZpc3RhLm1kI3Byb3Bvc3Rhcy1lLXBlcmd1bnRhcyDCtyByMVxuLSBTUkMtMDEgwrcgZG9jcy9lbnRyZXZpc3RhLm1kI2luZm9ybWFkbyDCtyByMVxuLSBTUkMtMDMgwrcgaHR0cHM6Ly93aWtpLmNvYmJsZW1vbi5jb20vaW5kZXgucGhwP3RpdGxlPVR1dG9yaWFscy9BbmltYXRpb25cXF9SZXBsYWNlbWVudFxuLSBTUkMtMDQgwrcgaHR0cHM6Ly9ibG9ja2JlbmNoLm5ldC9cbi0gU1JDLTA1IMK3IGh0dHBzOi8vbW9kcmludGguY29tL21vZHBhY2svY29iYmxldmVyc2VcblxuIyMgUGVuZMOqbmNpYXMgZGEgcGFzc2FnZW1cblxuLSBRLTAxIMK3IFF1YWlzIHBlcnNvbmFnZW5zIGVudHJhbSBubyBwcmltZWlybyByZWNvcnRlP1xuLSBRLTAyIMK3IFF1YWwgdmVyc8OjbyBlIGNhcnJlZ2Fkb3Igc2Vyw6NvIHVzYWRvcz9cbi0gUS0wMyDCtyBRdWUgdGVjbm9sb2dpYXMgZGV2ZW0gc2VyIGFkb3RhZGFzP1xuLSBRLTA0IMK3IFF1YWlzIGRlY2lzw7VlcyBzZWd1ZW0gYWJlcnRhcz9cblxuQSB2YWxpZGHDp8OjbyBlc3RydXR1cmFsIG7Do28gY29tcHJvdmEgZmF0b3MsIGFwcm92YcOnw6NvIG91IGV2aWTDqm5jaWFzLlxuIiwidGFyZ2V0cyI6WyJkb2NzL3Byb2pldG8vYXJxdWl0ZXR1cmEubWQiXX19 -->
- **DG-01 · Casos de uso** · r1 · [diagram-source](../diagramas/casos.json) · [diagram-image](../diagramas/casos.png) · [diagram-trace](../diagramas/casos.trace.json)
  ![Casos de uso](../diagramas/casos.png)
  - [Contexto documental](../diagramas/casos.md)

> **Contexto fornecido pelo Nodiagramn · r1**
>
> Trecho da origem. A incorporação preserva os estados informados e não aprova decisões.
>
> # BattleMotionLab
> 
> Notação · Casos de uso UML
> Catálogo · 608663c5b125670865ffc3df0e9b4f46825c51704c770989563bfa8d7011ea36
> 
> Projeto · BattleMotionLab (battle-motion)
> 
> Revisão da referência · r1
> 
> Sistema · Mod de animações de combate
> 
> ## Grupos e módulos
> 
> Não informado.
> 
> ## Elementos e responsabilidades
> 
> - jogador · Jogador · ator
> - testador · Testador · ator
> - UC-01 · Visualizar ataque · caso de uso · requisito RF-01 · requisito RF-02 · requisito RF-03
> - UC-02 · Verificar transição · caso de uso · requisito RF-05 · requisito RNF-02
> - UC-03 · Comparar ataques · caso de uso · requisito RF-04
> - UC-04 · Verificar compatibilidade · caso de uso · requisito RAS-01
> - UC-05 · Medir desempenho · caso de uso · requisito RNF-01
> - UC-06 · Instalar para teste · caso de uso · requisito RF-06
> 
> ## Relações
> 
> - edge\_c551a4221dfdc0cdc6 · Jogador → Visualizar ataque · association
> - edge\_5769884761b60b53cb · Testador → Verificar transição · association
> - edge\_bfeae821934a407c2d · Testador → Comparar ataques · association
> - edge\_6d95b02e9193f1ae26 · Testador → Verificar compatibilidade · association
> - edge\_34bd64dd4649effe4e · Testador → Medir desempenho · association
> - edge\_7a417c6aad0afa5bd8 · Jogador → Instalar para teste · association
> 
> ## Decisões e alternativas
> 
> Não informado.
> 
> ## Fatos da passagem
> 
> - RF-01 · Melhorar a apresentação visual dos ataques no recorte de personagens a confirmar.
> - RF-02 · Representar a preparação, a execução e o retorno de um ataque.
> - RF-03 · Integrar animações ao estado de combate suportado.
> - RF-04 · Permitir verificar diferentes ataques no cenário de teste.
> - RF-05 · Preservar o comportamento visual fora do ataque.
> - RF-06 · Disponibilizar instruções para instalar e verificar o mod na versão alvo.
> - RNF-01 · Avaliar o impacto das animações no desempenho do cliente.
> - RNF-02 · Evitar falhas visuais nas transições do recorte escolhido.
> - RAS-01 · Manter compatibilidade com a combinação de versões aprovada do modpack.
> - UC-01 · Visualizar ataque
> - UC-02 · Verificar transição
> - UC-03 · Comparar ataques
> - UC-04 · Verificar compatibilidade
> - UC-05 · Medir desempenho
> - UC-06 · Instalar para teste
> 
> ## Fontes
> 
> - SRC-02 · docs/entrevista.md#propostas-e-perguntas · r1
> - SRC-01 · docs/entrevista.md#informado · r1
> - SRC-03 · https://wiki.cobblemon.com/index.php?title=Tutorials/Animation\_Replacement
> - SRC-04 · https://blockbench.net/
> - SRC-05 · https://modrinth.com/modpack/cobbleverse
> 
> ## Pendências da passagem
> 
> - Q-01 · Quais personagens entram no primeiro recorte?
> - Q-02 · Qual versão e carregador serão usados?
> - Q-03 · Que tecnologias devem ser adotadas?
> - Q-04 · Quais decisões seguem abertas?
> 
> A validação estrutural não comprova fatos, aprovação ou evidências.
> 

<!-- dodocx:item eyJpZCI6IkRHLTAyIiwia2luZCI6ImRpYWdyYW1zIiwidGl0bGUiOiJWaXN1YWxpemHDp8OjbyBkbyBhdGFxdWUiLCJyZXZpc2lvbiI6InIxIiwib3JkZXIiOjEsInNvdXJjZUlkcyI6WyJTUkMtMDIiXSwicmVzdWx0IjoicmVzdWx0YWRvLWF0aXZpZGFkZS5qc29uIiwicmVzdWx0U2hhMjU2IjoiOGM2ZTgwMjdkMzA4MjcxMTkzZTMyYTc3YTg0NmFhNjZjOTdiZjY0YjgxNTZlMTg4ZDhjYTg1ZTBiZmQzNWFlOSIsIm91dHB1dHMiOlt7ImtpbmQiOiJkaWFncmFtLXNvdXJjZSIsInBhdGgiOiJkb2NzL2RpYWdyYW1hcy9hdGl2aWRhZGUuanNvbiIsInNoYTI1NiI6IjdlZjI3Mjc3MWVlN2E2ZGQxZGY2NWMyM2U5MDM0MTU1MGRkZjdhM2YyYTY5MmY4M2IyMzg0YTMyOThjZDU4ZmIifSx7ImtpbmQiOiJkaWFncmFtLWltYWdlIiwicGF0aCI6ImRvY3MvZGlhZ3JhbWFzL2F0aXZpZGFkZS5wbmciLCJzaGEyNTYiOiIzZWEzNWIwZGYzZjA5OWRhYmJlZjYzODRmNjdhNGY5OGEzNDgwY2E4Y2ZlZmFiYzk4ZWZiMTJjNjhkMWE3NWY2In0seyJraW5kIjoiZGlhZ3JhbS10cmFjZSIsInBhdGgiOiJkb2NzL2RpYWdyYW1hcy9hdGl2aWRhZGUudHJhY2UuanNvbiIsInNoYTI1NiI6ImRkODdiNjllYmIzZGU3ZWMzOTM4YWZhNzM1YjM2NThmMTc4YTYyYzU1OTk5ZjI3NTNlZDI3YmUzMTJmYTgwOGQifV0sImRldGFpbHMiOltdLCJjb250ZXh0RG9jdW1lbnQiOnsicGF0aCI6ImRvY3MvZGlhZ3JhbWFzL2F0aXZpZGFkZS5tZCIsInNoYTI1NiI6IjhlNTQ3OWNhNjBlMmVhOGMwMWE2ZDA2NDA3OTc5MWNkMTI1MWE5NGExOWVlZDM0MmE4YjIzYzRiMjQ5ZDNhZWIiLCJtYXJrZG93biI6IiMgVmlzdWFsaXphciBhdGFxdWVcblxuTm90YcOnw6NvIMK3IEF0aXZpZGFkZXMgVU1MXG5DYXTDoWxvZ28gwrcgNjA4NjYzYzViMTI1NjcwODY1ZmZjM2RmMGU5YjRmNDY4MjVjNTE3MDRjNzcwOTg5NTYzYmZhOGQ3MDExZWEzNlxuXG5Qcm9qZXRvIMK3IEJhdHRsZU1vdGlvbkxhYiAoYmF0dGxlLW1vdGlvbilcblxuUmV2aXPDo28gZGEgcmVmZXLDqm5jaWEgwrcgcjFcblxuIyMgR3J1cG9zIGUgbcOzZHVsb3NcblxuTsOjbyBpbmZvcm1hZG8uXG5cbiMjIEVsZW1lbnRvcyBlIHJlc3BvbnNhYmlsaWRhZGVzXG5cbi0gc3RhcnQgwrcgaW5pdGlhbCDCtyBuw7MgwrcgcmVxdWlzaXRvIFJGLTAxIMK3IHJlcXVpc2l0byBSRi0wMiDCtyByZXF1aXNpdG8gUkYtMDNcbi0gc3RlcFxcXzEgwrcgU2VsZWNpb25hciBjZW7DoXJpbyBlIHBlcnNvbmFnZW0gYXByb3ZhZG9zIMK3IG7DsyDCtyByZXF1aXNpdG8gUkYtMDEgwrcgcmVxdWlzaXRvIFJGLTAyIMK3IHJlcXVpc2l0byBSRi0wM1xuLSBzdGVwXFxfMiDCtyBBY2lvbmFyIGF0YXF1ZSDCtyBuw7MgwrcgcmVxdWlzaXRvIFJGLTAxIMK3IHJlcXVpc2l0byBSRi0wMiDCtyByZXF1aXNpdG8gUkYtMDNcbi0gc3RlcFxcXzMgwrcgT2JzZXJ2YXIgcHJlcGFyYcOnw6NvLCBleGVjdcOnw6NvIGUgcmV0b3JubyDCtyBuw7MgwrcgcmVxdWlzaXRvIFJGLTAxIMK3IHJlcXVpc2l0byBSRi0wMiDCtyByZXF1aXNpdG8gUkYtMDNcbi0gZW5kIMK3IGZpbmFsIMK3IG7DsyDCtyByZXF1aXNpdG8gUkYtMDEgwrcgcmVxdWlzaXRvIFJGLTAyIMK3IHJlcXVpc2l0byBSRi0wM1xuXG4jIyBSZWxhw6fDtWVzXG5cbi0gZmxvd1xcXzEgwrcgaW5pdGlhbCDihpIgU2VsZWNpb25hciBjZW7DoXJpbyBlIHBlcnNvbmFnZW0gYXByb3ZhZG9zIMK3IHNlbSByw7N0dWxvXG4tIGZsb3dcXF8yIMK3IFNlbGVjaW9uYXIgY2Vuw6FyaW8gZSBwZXJzb25hZ2VtIGFwcm92YWRvcyDihpIgQWNpb25hciBhdGFxdWUgwrcgc2VtIHLDs3R1bG9cbi0gZmxvd1xcXzMgwrcgQWNpb25hciBhdGFxdWUg4oaSIE9ic2VydmFyIHByZXBhcmHDp8OjbywgZXhlY3XDp8OjbyBlIHJldG9ybm8gwrcgc2VtIHLDs3R1bG9cbi0gZmxvd1xcXzQgwrcgT2JzZXJ2YXIgcHJlcGFyYcOnw6NvLCBleGVjdcOnw6NvIGUgcmV0b3JubyDihpIgZmluYWwgwrcgc2VtIHLDs3R1bG9cblxuIyMgRGVjaXPDtWVzIGUgYWx0ZXJuYXRpdmFzXG5cbk7Do28gaW5mb3JtYWRvLlxuXG4jIyBGYXRvcyBkYSBwYXNzYWdlbVxuXG4tIFJGLTAxIMK3IE1lbGhvcmFyIGEgYXByZXNlbnRhw6fDo28gdmlzdWFsIGRvcyBhdGFxdWVzIG5vIHJlY29ydGUgZGUgcGVyc29uYWdlbnMgYSBjb25maXJtYXIuXG4tIFJGLTAyIMK3IFJlcHJlc2VudGFyIGEgcHJlcGFyYcOnw6NvLCBhIGV4ZWN1w6fDo28gZSBvIHJldG9ybm8gZGUgdW0gYXRhcXVlLlxuLSBSRi0wMyDCtyBJbnRlZ3JhciBhbmltYcOnw7VlcyBhbyBlc3RhZG8gZGUgY29tYmF0ZSBzdXBvcnRhZG8uXG4tIFVDLTAxIMK3IFZpc3VhbGl6YXIgYXRhcXVlXG5cbiMjIEZvbnRlc1xuXG4tIFNSQy0wMiDCtyBkb2NzL2VudHJldmlzdGEubWQjcHJvcG9zdGFzLWUtcGVyZ3VudGFzIMK3IHIxXG4tIFNSQy0wMSDCtyBkb2NzL2VudHJldmlzdGEubWQjaW5mb3JtYWRvIMK3IHIxXG4tIFNSQy0wMyDCtyBodHRwczovL3dpa2kuY29iYmxlbW9uLmNvbS9pbmRleC5waHA_dGl0bGU9VHV0b3JpYWxzL0FuaW1hdGlvblxcX1JlcGxhY2VtZW50XG4tIFNSQy0wNCDCtyBodHRwczovL2Jsb2NrYmVuY2gubmV0L1xuLSBTUkMtMDUgwrcgaHR0cHM6Ly9tb2RyaW50aC5jb20vbW9kcGFjay9jb2JibGV2ZXJzZVxuXG4jIyBQZW5kw6puY2lhcyBkYSBwYXNzYWdlbVxuXG4tIFEtMDEgwrcgUXVhaXMgcGVyc29uYWdlbnMgZW50cmFtIG5vIHByaW1laXJvIHJlY29ydGU_XG4tIFEtMDIgwrcgUXVhbCB2ZXJzw6NvIGUgY2FycmVnYWRvciBzZXLDo28gdXNhZG9zP1xuLSBRLTAzIMK3IFF1ZSB0ZWNub2xvZ2lhcyBkZXZlbSBzZXIgYWRvdGFkYXM_XG4tIFEtMDQgwrcgUXVhaXMgZGVjaXPDtWVzIHNlZ3VlbSBhYmVydGFzP1xuXG5BIHZhbGlkYcOnw6NvIGVzdHJ1dHVyYWwgbsOjbyBjb21wcm92YSBmYXRvcywgYXByb3Zhw6fDo28gb3UgZXZpZMOqbmNpYXMuXG4iLCJ0YXJnZXRzIjpbImRvY3MvcHJvamV0by9hcnF1aXRldHVyYS5tZCJdfX0 -->
- **DG-02 · Visualização do ataque** · r1 · [diagram-source](../diagramas/atividade.json) · [diagram-image](../diagramas/atividade.png) · [diagram-trace](../diagramas/atividade.trace.json)
  - Fontes SRC-02
  ![Visualização do ataque](../diagramas/atividade.png)
  - [Contexto documental](../diagramas/atividade.md)

> **Contexto fornecido pelo Nodiagramn · r1**
>
> Trecho da origem. A incorporação preserva os estados informados e não aprova decisões.
>
> # Visualizar ataque
> 
> Notação · Atividades UML
> Catálogo · 608663c5b125670865ffc3df0e9b4f46825c51704c770989563bfa8d7011ea36
> 
> Projeto · BattleMotionLab (battle-motion)
> 
> Revisão da referência · r1
> 
> ## Grupos e módulos
> 
> Não informado.
> 
> ## Elementos e responsabilidades
> 
> - start · initial · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
> - step\_1 · Selecionar cenário e personagem aprovados · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
> - step\_2 · Acionar ataque · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
> - step\_3 · Observar preparação, execução e retorno · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
> - end · final · nó · requisito RF-01 · requisito RF-02 · requisito RF-03
> 
> ## Relações
> 
> - flow\_1 · initial → Selecionar cenário e personagem aprovados · sem rótulo
> - flow\_2 · Selecionar cenário e personagem aprovados → Acionar ataque · sem rótulo
> - flow\_3 · Acionar ataque → Observar preparação, execução e retorno · sem rótulo
> - flow\_4 · Observar preparação, execução e retorno → final · sem rótulo
> 
> ## Decisões e alternativas
> 
> Não informado.
> 
> ## Fatos da passagem
> 
> - RF-01 · Melhorar a apresentação visual dos ataques no recorte de personagens a confirmar.
> - RF-02 · Representar a preparação, a execução e o retorno de um ataque.
> - RF-03 · Integrar animações ao estado de combate suportado.
> - UC-01 · Visualizar ataque
> 
> ## Fontes
> 
> - SRC-02 · docs/entrevista.md#propostas-e-perguntas · r1
> - SRC-01 · docs/entrevista.md#informado · r1
> - SRC-03 · https://wiki.cobblemon.com/index.php?title=Tutorials/Animation\_Replacement
> - SRC-04 · https://blockbench.net/
> - SRC-05 · https://modrinth.com/modpack/cobbleverse
> 
> ## Pendências da passagem
> 
> - Q-01 · Quais personagens entram no primeiro recorte?
> - Q-02 · Qual versão e carregador serão usados?
> - Q-03 · Que tecnologias devem ser adotadas?
> - Q-04 · Quais decisões seguem abertas?
> 
> A validação estrutural não comprova fatos, aprovação ou evidências.
> 

<!-- dodocx:end diagrams -->
