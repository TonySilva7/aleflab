---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Padrões de engenharia (lembrete)

Antes de escrever ou alterar código, siga `docs/standards/engineering-standards.md`. Em resumo:

- Legível por qualquer desenvolvedor humano: nomes do domínio que revelam intenção, funções pequenas com uma responsabilidade, retorno antecipado, comentários só para o porquê.
- SOLID no MVVM: dependências injetadas (repositório, relógio), interfaces pequenas, extensão por dados/composição.
- Sem superengenharia: nenhum padrão, abstração ou camada sem uso concreto. Em dúvida, o óbvio.
- TypeScript estrito: sem `any`, uniões discriminadas, `readonly`; erros esperados como valores.
- React puro: sem `useEffect` desnecessário, estado derivado não vira estado, `"use client"` só nas folhas interativas.
- Testes determinísticos de comportamento para Model e ViewModel; bug corrigido ganha teste.
- Ao finalizar: percorra o checklist da seção 10 do documento de padrões.
