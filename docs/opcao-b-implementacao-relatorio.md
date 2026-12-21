# Opção B — implementação das cenas (Stage / Horizon)

Branch de desenvolvimento `claude/elegant-euler-6pz6lf`. Nada publicado, sem merge em `main`.

Cenas: Hero Stage, Manifesto (Sobre), Index (Serviços), Pipeline (Diferenciais), Showroom (Portfólio), Theater (ARGO PDV), Launchpad (Contato), Rodapé. A linha de horizonte laranja liga todas as seções.

## Medições (build de produção, Lighthouse local)
| | Opção A | Opção B completa |
|---|---|---|
| Mobile desempenho | 96–100 | 99, 99 e 88 (uma rodada com LCP 2,8 s por oscilação) |
| Mobile LCP / CLS | 1,5 s / 0 | 1,5 s / 0 (rodada ruim: 2,8 s) |
| Desktop desempenho / LCP / CLS | 100 / 0,4 s / 0 | 100 / 0,3 s / 0 |
| Acessibilidade / Boas práticas / SEO | 98 / 100 / 100 | 100 / 100 / 100 |
| Frames de scroll >50 ms (desktop e mobile 4x CPU) | 0 | 0 |
| Overflow horizontal 360–1440 | nenhum | nenhum |

Peso: 439–450 KiB (mobile), 525 KiB (desktop).

## Revisão visual — correções feitas
- Showroom: slide variante 2 sobrepunha texto e imagem; reposicionado. Slides sem espaço vazio.
- Pipeline: título colidia com os cards; personagem reposicionado; cards alinhados à linha.
- Theater: cabeçalho da seção colado ao anterior; módulos sobrepostos aos recortes flutuantes.
- Launchpad: título passou para trás do personagem; título reduzido e colunas corrigidas; horizonte sem cruzar texto.
- Mobile: Index mais compacto; contraste dos números do carrossel; hierarquia de títulos (h2 no Manifesto).
- Removidos `EntryScene`, `EngineScene` e `EcosystemScene`, que ficaram sem uso.
