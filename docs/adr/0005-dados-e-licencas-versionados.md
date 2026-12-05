# ADR 0005: Snapshots datados, manifesto e licença por camada

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

As fontes mudam e têm licenças diferentes (ODbL no OSM; condições próprias no GeoSampa e no Project Sidewalk).

## Decisão

Toda aquisição gera manifesto com URL, versão, data, SHA-256, cobertura, esquema, licença, restrições e responsável. Arquivos incompletos vão para quarentena, nunca são completados com registros inventados. Dados ficam fora do Git.

## Consequências

Reprodução exata e conformidade de licença; a licença do código não altera obrigações sobre bases derivadas.
