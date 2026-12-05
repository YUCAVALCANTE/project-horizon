# PGE: grafo pedonal e topologia

O grafo dirigido $G = (V, E)$ representa pontos de conexão, segmentos de calçada, travessias e acessos.

* **Lados separados:** uma rua com duas calçadas não é um único eixo quando há informação para distingui-las.
* **Sentidos separados:** arestas dirigidas representam a mesma calçada subindo e descendo, porque a inclinação muda o custo.
* **Proximidade não é conexão:** viadutos, túneis, cercas e desníveis exigem regras específicas; o *snapping* é limitado por
  distância e por evidência topológica.

| Entidade | Atributos principais |
|---|---|
| Node | ID, geometria, nível, tipo |
| Edge | origem, destino, comprimento, direção |
| Crossing | tipo, rampas, sinalização conhecida |
| Evidence | fonte, tempo, confiança, geometria |
| GraphVersion | snapshot, parâmetros, hash |

**Estruturas.** STRtree (ou R-tree) para localizar candidatos à associação; CSR para consultas rápidas, com tabela externa de
atributos e evidências; NetworkX como referência de correção em protótipos e testes.

**Invariantes a testar (propriedade):** toda aresta tem comprimento positivo; não há aresta entre níveis diferentes sem um acesso
explícito; reconstruir o grafo do mesmo snapshot produz o mesmo hash.
