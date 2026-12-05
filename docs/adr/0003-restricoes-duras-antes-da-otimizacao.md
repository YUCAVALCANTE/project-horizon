# ADR 0003: Restrições duras são aplicadas antes da otimização

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Uma escada confirmada não é um custo alto para quem não pode usar escadas: é um trecho impossível.

## Decisão

Restrições do perfil removem arestas inadmissíveis antes da busca; penalidades só ordenam o que sobra. Nenhuma rota viola uma restrição dura em silêncio.

## Consequências

Algumas consultas não terão resposta; a abstenção é explícita e explicada (ADR 0004).
