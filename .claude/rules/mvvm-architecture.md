---
paths:
  - "src/features/**"
  - "src/shared/**"
---

# Regras MVVM (resumo)

- `model/`: TypeScript puro; **não importa** React, Next nem `window`. Contém entidades, regras de negócio e **interfaces** de repositório.
- `viewmodel/`: hooks `useXxxViewModel`; estado de tela e ações; **sem JSX**; sem `localStorage` direto (repositório injetado por parâmetro ou contexto).
- `view/`: componentes burros; recebem dados e callbacks do ViewModel; **sem regra de domínio**.
- `shared/infra/`: implementações dos repositórios (ex.: `localStorage` com prefixo `aleflab:`).
- Direção permitida: View → ViewModel → Model. Nenhum import no sentido contrário e nenhuma View importando infra.
- Lógica nova de domínio (agendamento Leitner, correção de quiz, etc.) nasce no Model, com teste unitário; relógio e armazenamento são injetáveis.
- Rotas em `src/app` só montam a View da feature.
