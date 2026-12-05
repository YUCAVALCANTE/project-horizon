# Perguntas e hipóteses

## Pergunta central

Em que medida um motor de roteamento pedonal multicritério, baseado em evidências georreferenciadas e incerteza explícita,
consegue reduzir a exposição a barreiras observadas sem impor desvios excessivos, quando comparado a rotas convencionais?

## Hipóteses

| ID | Hipótese |
|---|---|
| H1 | Incorporar barreiras verificadas reduz incompatibilidades em rotas avaliadas de forma independente |
| H2 | Penalizar a ausência de evidência melhora a cobertura conhecida, mas pode aumentar a distância e reduzir caminhos disponíveis |
| H3 | Combinar observações de fontes distintas melhora a precisão de atributos quando a correspondência espacial e temporal é confiável |
| H4 | Visão computacional auxilia a priorização de auditorias, mas não substitui validação humana |

## Perguntas secundárias

| ID | Pergunta |
|---|---|
| RQ01 | Qual a cobertura e a atualidade dos atributos por região? |
| RQ02 | Qual o erro de associação de observações a trechos? |
| RQ03 | Qual o compromisso entre distância, esforço e incerteza? |
| RQ04 | Qual o ganho real da visão computacional? |
| RQ05 | O desempenho se mantém em bairros não vistos? |
| RQ06 | Como comunicar limitações de modo compreensível? |

## Experimentos

| ID | Experimento | Métrica principal |
|---|---|---|
| E01 | Menor caminho × Horizon | Barreiras incompatíveis por percurso |
| E02 | Com / sem incerteza | Cobertura conhecida e taxa de abstenção |
| E03 | Fusão × fonte única | Precisão da associação espacial |
| E04 | Visão computacional | Recall, precisão e calibração por classe |
| E05 | Transferência territorial | Desempenho em bairros não vistos |
| E06 | Escala | Latência, memória e throughput |

## Métricas

| Indicador | Definição operacional |
|---|---|
| Detour ratio | Distância sugerida / distância do baseline |
| Known coverage | Comprimento com atributo conhecido / comprimento total |
| Barrier exposure | Ocorrências incompatíveis verificadas por percurso |
| Abstention rate | Consultas sem resultado admissível / total |
| Match precision | Associações corretas / associações auditadas |
| Latency p95 | Percentil 95 do tempo de consulta |

Cobertura de um atributo $a$ num percurso $P$: $\text{Cobertura}(P,a) = \sum_{e \in P} L(e)\,\mathbb{1}[a \text{ conhecido}] / \sum_{e \in P} L(e)$.

A exposição a barreiras é medida por **auditoria independente**, não pelos dados do próprio algoritmo, para evitar avaliar o
sistema com a própria função de custo. A taxa de abstenção é publicada junto: um método que nunca oferece rota tem exposição
baixa e utilidade nenhuma.

## Protocolo

Unidade de avaliação: par origem-destino × perfil × versão do grafo. Pares cobrem distâncias, densidades, inclinações e graus de
auditoria; pontos de interesse públicos servem de origem e destino, sem endereços pessoais. Divisão espacial e temporal;
comparação pareada; resultados estratificados por perfil e cobertura, com intervalos de confiança por reamostragem. Tamanho
amostral calculado depois do piloto. Resultados nulos ou negativos são publicados.
