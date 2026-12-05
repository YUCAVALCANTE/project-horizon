# EFE: fusão de evidências e incerteza

<p align="center"><img src="../figuras/fusao-evidencias.png" alt="Observação humana, imagem licenciada e cadastro municipal passam por correspondência espacial e temporal, conflitos e validações, estado e custo por perfil" width="80%"></p>

Cada observação é registrada separadamente: categoria, fonte, instante de observação (quando houver), instante de ingestão,
localização, método e qualidade.

**Associação ao trecho.** Considera lado da via, direção, distância e compatibilidade de categoria. Observações ambíguas ficam
pendentes. Evidências conflitantes não são descartadas automaticamente: a versão do grafo registra a regra usada para resolver
ou manter o conflito.

**Escore candidato de confiabilidade**

$$q = \text{qualidade} \times \text{concordância} \times \text{atualidade}$$

O escore **não é apresentado como probabilidade** sem calibração empírica.

| Estado | Tratamento |
|---|---|
| Confirmado | Evidência adequada para um atributo delimitado |
| Candidato | Observação ainda não verificada |
| Conflitante | Fontes incompatíveis; revisão necessária |
| Desconhecido | Não há evidência suficiente |
| Obsoleto | Evidência além da política de validade |

O estado *desconhecido* é sempre distinto de *observado como livre de uma barreira específica* (ADR 0002).

**Bitemporalidade.** Cada atributo tem validade no território (`valid_from`, `valid_to`) e momento em que o sistema soube dele
(`ingested_at`). Isso permite reproduzir decisões antigas e avaliar modelos sem usar observações coletadas depois.
