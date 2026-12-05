# Arquitetura

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura lógica" width="80%"></p>

A primeira implementação é um **monólito modular em Python**. Ingestão, armazenamento, construção do grafo, inferência,
roteamento e avaliação têm interfaces independentes; componentes compilados (por exemplo, um núcleo de busca em Rust) só entram
depois de medir o gargalo. Avaliação e observabilidade atravessam todos os motores.

A API consulta sempre uma **versão imutável do grafo**. Atualizações são preparadas numa versão candidata, validadas e promovidas
de forma atômica, para que nenhuma consulta misture duas versões.

## Camadas de dados (Medallion)

<p align="center"><img src="docs/figuras/medallion.png" alt="Bronze, silver, gold e experimentos/API" width="60%"></p>

| Camada | Conteúdo |
|---|---|
| **Bronze** | Respostas e arquivos originais (JSON, GeoJSON, PBF), manifestos e checksums; nada é reescrito |
| **Silver** | Geometria, unidades, categorias, identificadores e datas normalizados em GeoParquet, com contratos e flags de qualidade |
| **Gold** | Grafo em CSR versionado, tabelas de evidência, índices espaciais, métricas e splits |

Transformações idempotentes: o mesmo snapshot produz o mesmo resultado lógico. Uma mudança de esquema falha de modo controlado.
Uma evidência nova não apaga a história do trecho. Distâncias em projeção métrica (SIRGAS 2000 / UTM 23S, EPSG:31983, depois
de verificar a origem da geometria); a API responde em WGS84 (GeoJSON).

## Módulos (`src/horizon/`)

| Módulo | Responsabilidade |
|---|---|
| `domain` | Entidades e contratos: Node, Edge, Crossing, Observation, EdgeEvidence, EdgeAttribute, RoutingProfile, RouteResult, GraphVersion |
| `ingestion` | Conectores (Project Sidewalk, OSM, GeoSampa) com manifesto, hash e licença |
| `graph` | **PGE**: topologia, regras de conectividade, índice espacial e CSR |
| `evidence` | **EFE**: associação espacial, estados de evidência, conflitos e proveniência |
| `cost` | **ACE**: perfis, restrições duras e função de custo |
| `routing` | **MRE**: Dijkstra, A*, busca multicritério e abstenção |
| `vision` | **UVE** (opcional): detecção em imagens licenciadas, só como evidência candidata |
| `evaluation` | Pares origem-destino, auditorias, métricas e benchmarks E01–E06 |
| `api` | FastAPI sobre versão imutável do grafo |
| `cli` | Tarefas reproduzíveis a partir de configurações versionadas |
| `assistant` | Camada auxiliar opcional (LLM/RAG/MCP), somente leitura |

## API proposta

| Endpoint | Responsabilidade |
|---|---|
| `GET /v1/graphs` | Versões disponíveis |
| `GET /v1/edges/{id}/evidence` | Evidência e estado dos atributos de um trecho |
| `POST /v1/routes` | Rotas condicionais, custos desagregados, avisos e cobertura |
| `GET /v1/coverage` | Cobertura por região e atributo |
| `POST /v1/feedback` | Relato voluntário, sujeito a moderação |

Toda resposta traz versão do grafo, versão do perfil, data da última observação relevante, custos desagregados, avisos e estado
de cobertura. Erros são semânticos (perfil inválido, ponto fora da cobertura, sem conexão, dados insuficientes, falha interna):
**ausência de caminho não é erro de servidor**. Origens e destinos precisos não são persistidos sem autorização.

## Camada auxiliar: LLM, RAG e MCP

Opcional e fora do núcleo. Uma LLM pode explicar resultados já calculados e recuperar documentação; **não inventa atributos de
rua, não decide se uma travessia é segura e não substitui o roteamento**. Documentos e relatos externos são dados, nunca
instruções. Ferramentas MCP previstas, todas de leitura: `get_edge_evidence`, `compare_routes`, `explain_uncertainty`,
`search_documentation`.

## Observabilidade

Versão do grafo, duração, erros e contadores agregados (pytest, OpenTelemetry), sem coordenadas pessoais nos logs padrão.
