# UVE: visão computacional responsável (opcional)

<p align="center"><img src="../figuras/visao-computacional.png" alt="Imagens reais autorizadas, anotação e divisão por local, detecção/segmentação, calibração e revisão humana, evidência candidata e nunca certificação" width="60%"></p>

Tarefa inicial: **detectar ou segmentar** rampas, escadas, obstáculos e degradação de superfície em imagens reais autorizadas.
Não é avaliação automática de conformidade normativa.

| Etapa | Controle |
|---|---|
| Aquisição | Licença compatível com treino, anotação e redistribuição; consentimento |
| Anotação | Manual de classes e dupla revisão |
| Treino | Divisão por região e data (sem imagens quase idênticas em treino e teste) |
| Inferência | Limiar calibrado por classe |
| Publicação | Revisão humana e proveniência |

Métricas: precisão, recall, mAP, calibração e análise de falhas, comparando um detector simples com arquiteturas de
detecção/segmentação. Rostos e placas minimizados ou anonimizados. **Se não houver acervo licenciado suficiente, o módulo é
adiado** e o Horizon segue com dados tabulares e auditorias reais.
