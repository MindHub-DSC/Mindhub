# Resumo da execução — UC22 (Consultar Perfil de Especialista)

> A execução de busca e a de alteração foram feitas juntas. O relato completo (decisões, desvios, evidências, o que falta) está em [`14-uc-alterar-resumo-da-execucao-uc23.md`](./14-uc-alterar-resumo-da-execucao-uc23.md). Este arquivo só aponta o que é específico do UC22.

- **Prompt de origem:** `uc-buscar.md` **não existe** no repositório. Usei como molde o exemplo `uc-14-buscar-produto.md` (resultado da Etapa 1 do CeliLac, outro domínio) e o `14-uc-alterar.md`. Nada do domínio de produtos foi copiado.
- **Especificação:** `docs/planejamento/uc22/02-uc22-consultar-perfil-especialista.md` (proposta; decisões marcadas **[recomendado]** e **[candidata]**).
- **Rota e contrato:** `GET /especialistas/:id` → `200` com os seis campos, `404`, `400` (id fora de UUID), `503` (falha de armazenamento; no modelo do CeliLac era `500`, aqui vale a semântica já adotada no MindHub).
- **Implementação:** `buscarPorId` na porta (aditivo), `ConsultarPerfilEspecialista`, `PerfilNaoEncontrado`, rota `GET` e `404` no filtro de oferta. Reaproveitada pelo UC23.
- **Cobertura:** `docs/uc/uc22/relatorios/A.md` — 8 Coberto · 2 Parcial · 1 Não implementado (autorização, ADR-0002).
- **Evidências:** `docs/uc/uc22/evidencias/fase-B/` (RED: 3 testes e 2 suítes falhando; GREEN: 54 passando; suíte final: 104 unitários e 48 de integração/e2e com PostgreSQL passando).
- **Não executado:** os cenários 7 a 9 de `mindhub-backend/requests.http` e a falha real do banco (só simulada).

**Perguntas em aberto:** Q1 (perfil `SUSPENSO` deve ser visível para terceiros?), Q2 (códigos UC22/UC23), Q3 (consulta pública após a autenticação?).
