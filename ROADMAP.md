# Roadmap

Plano de desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2029**, depois do Project Daedalus (2027) e do
Project Veritas (2028), com colaboração de especialistas e usuários na fase de validação. Os prazos são estimativas, não
promessa: dependem de dados, permissões, apoio de campo e dos primeiros resultados. **A decisão de continuar um módulo depende
do critério de aceite, não do prazo.**

| Mês do projeto (proposta) | Calendário | Entrega |
|---|---|---|
| M1–M2 | jan – fev 2029 | Pesquisa, licenças, aquisição e perfilamento |
| M3–M4 | mar – abr 2029 | Grafo e associação espacial auditada |
| M5–M6 | mai – jun 2029 | Custos, roteamento baseline e alternativas |
| M7–M8 | jul – ago 2029 | Validação independente e ablações |
| M9–M10 | set – out 2029 | API, SDK, interface e testes de acessibilidade |
| M11–M12 | nov – dez 2029 | Benchmark final, documentação e release de pesquisa |

Recursos iniciais: computador local, armazenamento para snapshots e ferramentas geoespaciais em Python. Custos de auditoria,
infraestrutura e GPU serão estimados depois do piloto; não há orçamento contratado.

## Releases

### v0.1 Foundation · jan – fev 2029

**Critério de aceite:** Fontes, licenças, snapshots com manifesto e relatório de cobertura.

- [ ] Revisão de escopo: Project Sidewalk, AccessMap/OpenSidewalks e trabalhos relacionados, com critérios de seleção
- [ ] Catálogo de fontes e inventário de licenças por camada (Sidewalk, OSM/ODbL, GeoSampa)
- [ ] Snapshots datados com manifesto: URL, versão, data, SHA-256, cobertura, esquema e licença
- [ ] Relatório de qualidade e cobertura por região e atributo

### v0.2 Pedestrian Graph · mar – abr 2029

**Critério de aceite:** Grafo pedonal e associação espacial auditada.

- [ ] PGE: grafo dirigido com calçadas, travessias e acessos; lados da via e sentidos separados
- [ ] Regras de conectividade: viadutos, túneis, cercas e desníveis; snapping limitado por distância
- [ ] Índice espacial (STRtree) e camada Gold em CSR com tabela externa de atributos
- [ ] EFE: associação observação-trecho (lado, direção, distância, categoria) e amostra auditada

### v0.3 Routing · mai – jun 2029

**Critério de aceite:** Custos por perfil, roteamento baseline e alternativas.

- [ ] ACE: perfis declarativos, restrições duras e custo c(e,p) com pesos documentados
- [ ] MRE: Dijkstra (referência), A* com heurística admissível
- [ ] Busca multicritério com rótulos não dominados e limite epsilon (perda medida)
- [ ] Abstenção explícita e explicação por trecho

### v0.4 Validation · jul – ago 2029

**Critério de aceite:** Validação independente e ablações.

- [ ] Pares origem-destino estratificados por distância, densidade, inclinação e grau de auditoria
- [ ] Auditoria independente com pessoas com deficiência e especialistas (consentimento e protocolo)
- [ ] E01–E03 e E05: Horizon × menor caminho × AccessMap; com/sem incerteza; fusão × fonte única; bairros não vistos
- [ ] Ablação de incerteza, fusão e atributos de terreno

### Urban Vision (condicional) · jun – out 2029

**Critério de aceite:** Só avança se houver imagens com licença compatível; senão é adiado sem afetar o resto.

- [ ] Acervo de imagens autorizadas, com anonimização de rostos e placas
- [ ] Manual de classes e anotação com dupla revisão; divisão por local e sessão
- [ ] E04: detector simples × detecção/segmentação; precisão, recall, mAP e calibração
- [ ] Detecções publicadas só como evidência candidata, com revisão humana

### v0.5 Platform · set – out 2029

**Critério de aceite:** API, SDK, interface e testes de acessibilidade.

- [ ] API versionada (OpenAPI) sobre versão imutável do grafo; erros semânticos
- [ ] SDK Python e CLI a partir de configurações versionadas
- [ ] Horizon Explorer: alternativas em texto, mapa como complemento, teclado e leitor de tela
- [ ] Avaliação com WCAG 2.2 como referência, sem reivindicar conformidade antes de auditoria

### v1.0 Research Release · nov – dez 2029

**Critério de aceite:** Benchmark final, documentação e release de pesquisa.

- [ ] E06: latência p50/p95, memória e throughput em hardware documentado
- [ ] Relatório com métricas estratificadas, erros críticos e casos em que o menor caminho foi melhor
- [ ] Snapshots, configurações e instruções de reprodução, respeitando licenças e privacidade
- [ ] Camada auxiliar opcional (LLM/RAG/MCP) somente leitura, avaliada por fidelidade e abstenção

## Research Sprint 01 (jan – fev 2029)

**Pergunta:** que proporção dos segmentos pedonais da região piloto tem evidência utilizável sobre barreiras, e qual a precisão
da associação espacial dessas evidências?

| ID | Tarefa | Entregável verificável |
|---|---|---|
| S01 | Catalogar fontes e licenças | Catálogo de fontes e licenças |
| S02 | Baixar snapshots reais (Sidewalk e OSM) | Manifestos e hashes |
| S03 | Perfilar qualidade e cobertura | Relatório de qualidade e cobertura |
| S04 | Construir o grafo pedonal inicial | Grafo versionado da região candidata |
| S05 | Auditar associações | Amostra revisada de forma independente, com critérios registrados |
| S06 | Benchmark inicial | Relatório e decisão go/no-go sobre a região piloto |

**Definition of Done:** relatório reproduzível, conjunto canônico com manifesto e decisão fundamentada sobre a região piloto.
O sprint não termina com um aplicativo de navegação.

## Publicações previstas

1. Geometria da mobilidade pedonal: topologia e conectividade.
2. Evidência urbana incompleta: cobertura, temporalidade e conflito.
3. Roteamento com incerteza: fronteira de Pareto e abstenção.
4. Visão computacional para auditoria: validação de detecções.
5. Horizon: arquitetura e benchmark integrado.

## Riscos e critérios de interrupção

| Risco | Prob. / impacto | Mitigação |
|---|---|---|
| Cobertura desigual | alta / alto | Medir e abster-se |
| Erro de lado da via | alta / crítico | Revisão espacial independente |
| Dados antigos | alta / alto | Política de validade e avisos |
| Ausência de imagens licenciadas | média / médio | Adiar o módulo de visão |
| Viés territorial | alta / alto | Amostra estratificada |
| Vazamento de localização | média / crítico | Minimizar e auditar |
| Confiança indevida | alta / crítico | Linguagem cuidadosa e testes participativos |

Se uma falha crítica for descoberta, a versão afetada sai de uso público e os resultados são corrigidos. A navegação pública
pode ser adiada indefinidamente se a validação de campo não sustentar o uso.
