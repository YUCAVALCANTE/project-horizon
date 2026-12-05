# MRE: roteamento multicritério

<p align="center"><img src="../figuras/fluxo-roteamento.png" alt="Origem e destino e preferências explícitas passam por validação do perfil e do grafo, restrições duras e dados desconhecidos, busca de caminhos não dominados, e terminam em alternativas com evidências ou abstenção" width="80%"></p>

Custo de um caminho $P$ para o perfil $p$:

$$C(P, p) = \sum_{e \in P} c(e, p)$$

| Algoritmo | Uso |
|---|---|
| Dijkstra | Referência de correção (custos não negativos) |
| A* | Busca com heurística admissível: distância métrica × custo mínimo por metro, quando conhecido |
| Label-setting multicritério | Alternativas não dominadas em (distância, exposição a barreiras, desconhecimento) |
| Limite $\varepsilon$ | Controle do custo computacional, com a perda medida |

**Dominância.** Um caminho domina outro quando não é pior em nenhum objetivo e é estritamente melhor em pelo menos um. A fronteira
de Pareto pode crescer rápido; por isso o número de rótulos é limitado e a aproximação $\varepsilon$ é avaliada.

**Abstenção.** Se não há percurso compatível com as restrições ou a informação é insuficiente, a resposta é uma abstenção
explícita, com o motivo. Alternativas condicionais podem ser retornadas para análise, **nunca descritas como garantidamente
acessíveis** (ADR 0004).

**Invariantes a testar:** Dijkstra e A* retornam o mesmo custo; nenhuma rota contém aresta removida por restrição dura; toda
alternativa retornada é não dominada no conjunto retornado.
