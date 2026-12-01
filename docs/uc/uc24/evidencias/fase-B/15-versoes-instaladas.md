# Evidência 15-versoes-instaladas

- **Comando:** `pnpm list --depth 0`
- **Data e hora:** 2026-12-01 17:29:58 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
Legend: production dependency, optional only, dev only

frontend@0.0.0 <REPO>\frontend (PRIVATE)
│
│   dependencies:
├── react@19.3.1
├── react-dom@19.3.1
├── react-router-dom@7.18.7
│
│   devDependencies:
├── @testing-library/dom@10.4.2
├── @testing-library/jest-dom@8.0.0
├── @testing-library/react@16.3.3
├── @testing-library/user-event@14.6.13
├── @types/node@26.6.11
├── @types/react@19.3.3
├── @types/react-dom@19.3.0
├── @vitejs/plugin-react@6.3.0
├── jsdom@31.0.1
├── oxlint@1.96.0
├── typescript@7.0.2
├── vite@8.4.0
└── vitest@5.1.2

16 packages
```

## Leitura do resultado

Versões efetivamente instaladas (pnpm add sem fixar versão traz a mais recente publicada no momento da instalação; não foi consultada outra fonte). TypeScript ~7.0.2, Vite 8 e Vitest 5 vieram do gerador e do registro, não do material.


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.
