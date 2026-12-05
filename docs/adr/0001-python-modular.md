# ADR 0001: Monólito modular em Python

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

O projeto é individual e de pesquisa; microsserviços acrescentariam operação sem ganho mensurável.

## Decisão

Um pacote Python com fronteiras de domínio claras. Componentes compilados (Rust) só depois de um benchmark que mostre o gargalo.

## Consequências

Simplicidade e reprodução; a separação por interfaces permite extrair um serviço no futuro.
