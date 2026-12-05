<p align="center"><img src="docs/figuras/capa.png" alt="Rede pedonal: a rota mais curta passa por uma escada; a alternativa segue por travessia e rampa; um trecho sem evidência aparece tracejado" width="100%"></p>

<h1 align="center">Project Horizon</h1>

<p align="center"><b>Adaptive Urban Accessibility Intelligence Engine</b><br>
Infraestrutura aberta para modelar barreiras urbanas, calcular rotas pedonais adaptadas a cada pessoa e mostrar o quanto se sabe (e o quanto não se sabe) sobre cada trecho.</p>

<p align="center">
<img alt="status" src="https://img.shields.io/badge/status-proposta%20de%20pesquisa-5856d6">
<img alt="início" src="https://img.shields.io/badge/in%C3%ADcio-jan%2F2029-007aff">
<img alt="v1.0" src="https://img.shields.io/badge/v1.0-dez%2F2029-34c759">
<img alt="licença" src="https://img.shields.io/badge/licen%C3%A7a-Apache%202.0-8e8e93">
</p>

<p align="center"><a href="https://yucavalcante.com/project-horizon/"><b>Página do projeto</b></a> · <a href="ROADMAP.md">Roadmap</a> · <a href="ARCHITECTURE.md">Arquitetura</a> · <a href="research/proposta/Project_Horizon_v0.1.docx">Proposta técnica (v0.1)</a></p>

> **Status: proposta de pesquisa (v0.1, dez/2026).** Este repositório guarda a concepção, a arquitetura e o plano. Ainda não há implementação, resultado experimental nem certificação de acessibilidade. O desenvolvimento começa em **janeiro de 2029**, depois do [Project Daedalus](https://github.com/YUCAVALCANTE/project-daedalus) (2027) e do [Project Veritas](https://github.com/YUCAVALCANTE/project-veritas) (2028).

---

## O problema

Uma rua marcada como "caminhável" num mapa não diz a largura livre da calçada, se ela é contínua, se tem degrau, rampa ou inclinação forte. Uma única barreira pode inviabilizar um percurso inteiro, mesmo curto. E as necessidades variam: a inclinação que é só esforço extra para uma pessoa é um impedimento para outra; para quem tem baixa visão, travessias e continuidade da calçada pesam mais que a distância.

A pergunta não é qual o menor caminho, mas **quais alternativas são compatíveis com as necessidades declaradas**, **sem confundir falta de informação com falta de obstáculo**.

> **Princípio central:** o Horizon não certifica acessibilidade nem garante segurança. Toda rota é condicional à evidência disponível; quando não há caminho compatível ou a informação é insuficiente, o sistema se abstém e explica por quê.

## Pergunta central

> Em que medida um motor de roteamento pedonal **multicritério**, baseado em **evidências georreferenciadas** e **incerteza explícita**, consegue reduzir a exposição a barreiras observadas sem impor desvios excessivos, quando comparado a rotas convencionais?

| Hipótese | O que testar |
|---|---|
| **H1 · barreiras** | Incorporar barreiras verificadas reduz incompatibilidades em rotas avaliadas de forma independente |
| **H2 · incerteza** | Penalizar a falta de evidência melhora a cobertura conhecida, mas pode aumentar a distância e reduzir caminhos disponíveis |
| **H3 · fusão** | Combinar fontes melhora a precisão dos atributos quando a correspondência espacial e temporal é confiável |
| **H4 · visão** | Visão computacional ajuda a priorizar auditorias, mas não substitui validação humana |

As seis perguntas secundárias (RQ01–RQ06) estão em [research/perguntas-e-hipoteses.md](research/perguntas-e-hipoteses.md). Resultados nulos ou negativos serão publicados.

## Os cinco motores

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura: Project Sidewalk, OpenStreetMap e GeoSampa/auditoria alimentam ingestão e qualidade; daí saem o grafo pedonal temporal e o registro de evidências, que alimentam o motor de custos e a visão computacional; ambos chegam ao roteamento multicritério, exposto por API/SDK e interface acessível" width="80%"></p>

| Motor | O que faz | Pasta |
|---|---|---|
| **PGE** · Pedestrian Graph Engine | Grafo dirigido de calçadas, travessias e acessos; cada lado da rua e cada sentido de inclinação separados | [`graph/`](src/horizon/graph) |
| **EFE** · Evidence Fusion Engine | Registra cada observação com fonte e data, associa ao trecho certo e mantém os estados confirmado, candidato, conflitante, desconhecido e obsoleto | [`evidence/`](src/horizon/evidence) |
| **ACE** · Accessibility Cost Engine | Custo por trecho conforme o perfil declarado: restrições duras antes, penalidades explícitas depois | [`cost/`](src/horizon/cost) |
| **MRE** · Multi-objective Routing Engine | Dijkstra, A* e busca multicritério (fronteira de Pareto) entre distância, barreiras e desconhecimento; abstenção quando não há rota | [`routing/`](src/horizon/routing) |
| **UVE** · Urban Vision Engine | Opcional: detecção de rampas, escadas e obstáculos em imagens licenciadas, só como evidência candidata para revisão | [`vision/`](src/horizon/vision) |

A matemática de cada motor está em [docs/mathematical_models/](docs/mathematical_models) e as decisões de arquitetura em [docs/adr/](docs/adr).

## Roadmap e prazos

Desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2029**, com especialistas e usuários na fase de validação. Cada release só fecha quando cumpre o critério de aceite; o primeiro marco é um relatório de cobertura real e um grafo piloto, **antes** de qualquer interface ou IA.

| Período | Release | Critério de aceite |
|---|---|---|
| jan – fev 2029 | **v0.1 Foundation** | Fontes, licenças, snapshots com manifesto e relatório de cobertura |
| mar – abr 2029 | **v0.2 Pedestrian Graph** | Grafo pedonal e associação espacial auditada |
| mai – jun 2029 | **v0.3 Routing** | Custos por perfil, roteamento baseline e alternativas |
| jul – ago 2029 | **v0.4 Validation** | Validação independente e ablações |
| jun – out 2029 | **Urban Vision** *(condicional)* | Só se houver imagens com licença adequada |
| set – out 2029 | **v0.5 Platform** | API, SDK, interface e testes de acessibilidade |
| nov – dez 2029 | **v1.0 Research Release** | Benchmark final, documentação e release de pesquisa |

Detalhes, entregáveis e o primeiro sprint em [ROADMAP.md](ROADMAP.md). Cada release é um *milestone* no GitHub.

### Primeira entrega (Research Sprint 01, jan–fev 2029)

> Que proporção dos segmentos pedonais da região piloto tem evidência utilizável sobre barreiras, e qual a precisão da associação espacial dessas evidências?

Snapshots reais do Project Sidewalk e do OpenStreetMap com manifesto, análise de cobertura e uma amostra de associações revisada de forma independente. O sprint termina com um relatório reproduzível e uma decisão sobre a região piloto, **não com um aplicativo de navegação**.

## Dados

| Fonte | Papel |
|---|---|
| [Project Sidewalk São Paulo](https://sidewalk-sao-paulo.cs.washington.edu/about) | Rótulos de barreiras, clusters, segmentos e validações (API pública) |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Rede pedonal e atributos de calçada, superfície, inclinação e rampas (ODbL) |
| [GeoSampa](https://geosampa.prefeitura.sp.gov.br/) | Camadas oficiais do município via WMS/WFS |
| Auditoria de campo | Observações reais, consentidas, com protocolo próprio |

Primeiro laboratório: **uma região piloto de São Paulo**, escolhida por cobertura, diversidade topográfica e possibilidade de auditoria (não só a região com os melhores dados). Só dados reais; nenhuma imagem de serviço de mapas usada sem licença. Dicionário em [docs/data_dictionary/](docs/data_dictionary).

## Validação

<p align="center"><img src="docs/figuras/protocolo-validacao.png" alt="Bairros de treino, validação e teste; auditorias independentes; comparação pareada de rotas; intervalos de confiança por perfil" width="70%"></p>

* **Divisão espacial e temporal**: bairros de treino, validação e teste separados; teste congelado antes dos ajustes finais.
* **Auditoria independente**: pessoas com deficiência e especialistas, com consentimento e protocolo de segurança. Ninguém precisa percorrer uma rota arriscada.
* **Comparação pareada**: os mesmos pares origem-destino e a mesma versão do grafo para todos os algoritmos, contra o menor caminho e contra um roteador acessível existente ([AccessMap](https://github.com/AccessMap/accessmap)).
* **Seis experimentos (E01–E06)** e métricas: detour ratio, cobertura conhecida, exposição a barreiras, taxa de abstenção, precisão de associação e latência p95.

## Princípios

1. **Desconhecido não é livre**: largura desconhecida não é zero, inclinação desconhecida não é plano.
2. **Restrição dura é dura**: nenhuma rota viola uma restrição do perfil em silêncio.
3. **Abstenção é resposta**: sem caminho compatível, o sistema diz isso e mostra o porquê.
4. **Privacidade por padrão**: preferências ficam no dispositivo; nenhum diagnóstico exigido; nenhuma coordenada pessoal em log.
5. **O mapa é complemento**: toda informação tem alternativa em texto, navegável por teclado e leitor de tela.
6. **Simples antes de complexo**: Python, GeoParquet, DuckDB e CSR; Rust ou banco de grafos só com ganho medido.

## Estrutura

```
project-horizon/
├── research/          # pergunta, hipóteses, revisão de literatura, proposta técnica
├── docs/              # arquitetura, ADRs, modelos matemáticos, dicionário, página
├── configs/           # fontes, perfis de roteamento e políticas de evidência (declarativo)
├── src/horizon/       # pacote Python, um subpacote por domínio (ainda só a estrutura)
│   ├── domain/  ingestion/  graph/  evidence/  cost/  routing/  vision/
│   └── evaluation/  api/  cli/  assistant/
├── notebooks/  benchmarks/  apps/explorer/
├── tests/
└── data/              # fora do Git; só manifestos
```

## Stack prevista

Python · GeoPandas · Shapely · PyProj · PyArrow · GeoParquet · DuckDB · PostGIS · OSMnx · NetworkX · SciPy (CSR) · FastAPI · TypeScript · MapLibre · PyTorch/ONNX (opcional) · pytest · OpenTelemetry · Docker · GitHub Actions

## Como citar

Veja [CITATION.cff](CITATION.cff).

## Referências principais

* Saha et al. (2019). [Project Sidewalk: A Web-based Crowdsourcing Tool for Collecting Sidewalk Accessibility Data at Scale](https://makeabilitylab.cs.washington.edu/projects/sidewalk/). *CHI*.
* [Project Sidewalk São Paulo: API](https://sidewalk-sao-paulo.cs.washington.edu/v3/api-docs/rawLabels) (rawLabels, labelClusters, streets, validations).
* [AccessMap](https://github.com/AccessMap/accessmap) / OpenSidewalks: roteamento acessível de referência.
* W3C (2023). [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/).
* Brasil (2018). [Lei nº 13.709, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

Lista completa em [research/revisao-literatura.md](research/revisao-literatura.md).

---

Apache 2.0 (código próprio; dados e dependências têm licenças próprias, como a ODbL do OpenStreetMap) · Yury Cavalcante · [yucavalcante.com](https://yucavalcante.com) · [LinkedIn](https://www.linkedin.com/in/yucavalcante/)
