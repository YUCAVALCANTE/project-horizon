# ADR 0007: LLM e MCP somente leitura e fora do núcleo

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Modelos de linguagem podem inventar atributos e obedecer instruções escondidas em documentos.

## Decisão

O núcleo funciona sem LLM, sem serviço pago e sem rede durante a consulta. A camada auxiliar só explica resultados do motor, com proveniência, e usa ferramentas de leitura.

## Consequências

Explicações em linguagem natural opcionais, sem risco para o resultado do roteamento.
