# ACE: custo de acessibilidade por perfil

O custo de um trecho depende do perfil declarado $p$, do comprimento, da inclinação, da superfície, da largura livre e das
barreiras conhecidas.

$$c(e, p) = L(e) + w_b \, b(e, p) + w_u \, u(e) + w_s \, s(e, p)$$

| Variável | Interpretação |
|---|---|
| $L(e)$ | Comprimento em metros |
| $b(e,p)$ | Penalidade de barreira para o perfil $p$ |
| $u(e)$ | Penalidade por desconhecimento |
| $s(e,p)$ | Esforço relativo associado à inclinação |
| $w$ | Pesos explícitos, documentados e ajustáveis pelo usuário |

**Ordem das operações.**

1. Restrições duras removem arestas inadmissíveis (ex.: escada confirmada para um perfil que não aceita escadas). ADR 0003.
2. Penalidades em unidades equivalentes de distância (ou objetivos separados, ver MRE) ordenam o que sobrou.

**Regras.**

* $c(e,p) \ge 0$ sempre, para permitir Dijkstra.
* Pesos nunca são inferidos de diagnóstico; o perfil é declarado e modificável.
* A penalidade de incerteza $u(e)$ desestimula atributos desconhecidos **sem declarar o trecho inacessível**.
* Inclinação estimada por elevação só quando resolução e qualidade permitem; modelo digital de terreno não substitui medição de
  inclinação transversal nem de rampas.

**Exemplos de perfil** (configs/profiles/): evitar escadas, limitar inclinação, priorizar largura livre, priorizar travessias
documentadas, reduzir distância, preferir evidências recentes.
