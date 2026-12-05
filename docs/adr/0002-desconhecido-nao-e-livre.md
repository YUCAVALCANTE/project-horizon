# ADR 0002: Desconhecido é um estado, não um valor padrão

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Fontes de acessibilidade são incompletas. Tratar ausência de dado como ausência de barreira produziria rotas falsamente seguras.

## Decisão

Todo atributo tem um estado (confirmado, candidato, conflitante, desconhecido, obsoleto). Largura desconhecida não vira zero, inclinação desconhecida não vira plano, e um rótulo num trecho não autoriza inferir a ausência de outras barreiras.

## Consequências

Mais trabalho de modelagem e respostas às vezes menos "bonitas", em troca de honestidade sobre o que se sabe.
