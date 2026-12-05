# Modelo canônico

Integra fontes sem depender dos identificadores internos delas; chaves externas ficam em tabelas de correspondência. Toda
evidência mantém vínculo com a versão original, mesmo quando reclassificada.

| Tabela | Campos essenciais |
|---|---|
| `pedestrian_edge` | `edge_id`, `from_node`, `to_node`, `geometry`, `length_m` |
| `observation` | `obs_id`, `category`, `source_id`, `observed_at`, `ingested_at` |
| `edge_evidence` | `edge_id`, `obs_id`, `match_score`, `review_status` |
| `edge_attribute` | `edge_id`, `attribute`, `value`, `state`, `valid_from`, `valid_to` |
| `routing_profile` | `profile_id`, `constraints`, `weights`, `version` |
| `route_result` | `graph_version`, `profile_version`, `edges`, `costs`, `warnings` |

## Contratos

Geometria válida, CRS declarado, unidade, cardinalidade, datas, domínios de categoria e integridade referencial. **Ausência de
valor nunca vira zero**: largura desconhecida não é largura nula; inclinação desconhecida não é terreno plano.

## Fontes (Bronze)

| Fonte | Conteúdo | Cuidados |
|---|---|---|
| Sidewalk `rawLabels` | Rótulos georreferenciados | Possível erro de posição |
| Sidewalk `labelClusters` | Barreiras agregadas | Revisar o agrupamento |
| Sidewalk `streets` | Segmentos e estatísticas de auditoria | Associação ao trecho auditada |
| Sidewalk `validations` | Concordância entre anotadores | |
| OpenStreetMap | Rede pedonal e atributos | Incompletude variável; ODbL |
| GeoSampa | Camadas oficiais (WMS/WFS) | Validar licença e data; "rota de recuperação de passeio" indica plano, não condição atual |
| Auditoria de campo | Observações consentidas | Protocolo próprio |
