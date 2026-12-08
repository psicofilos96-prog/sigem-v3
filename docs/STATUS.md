# Situação do SIGEM v3

**Situação atual:** Registro da Fase 0. Atualizado ao fim da fase em 08/12/2026.

## 1. Versões usadas

Todas registradas sem intervalo (`x.y.z`) no `package.json`; um teste (`scripts/package-versions.test.mjs`) impede intervalos.

| Ferramenta | Versão |
|---|---|
| Node.js (CI e mínimo) | 22 |
| Next.js (App Router) | 16.5.1 |
| React / React DOM | 19.3.1 |
| TypeScript (`strict: true`) | 5.9.3 |
| Tailwind CSS | 4.3.3 |
| shadcn/ui (CLI, estilo `base-nova`) | 4.24.1 |
| ESLint / eslint-config-next | 10.16.0 / 16.5.1 |
| Prettier | 3.10.2 |
| Vitest / Vite | 5.1.2 / 8.4.2 |
| axe-core | 4.14.1 |

**TypeScript 5.9.3 e não 7.0.2.** O npm já publica o TypeScript 7.0.2, mas o gerador oficial do Next.js 16.5.1 fixa a série 5. Mantive a combinação que o Next.js declara, para não quebrar tipagem e build. Rever quando o Next.js passar a gerar projetos com o TypeScript 7.

## 2. O que foi feito

1. **Projeto base:** Next.js com App Router, `src/`, alias `@/*`, TypeScript estrito, Tailwind CSS e shadcn/ui. Interface em pt-BR (`lang="pt-BR"`). Fonte do sistema, sem download do Google Fonts.
2. **Qualidade:** ESLint (regras do Next.js + desligamento das regras de formatação que conflitam com o Prettier), Prettier, Vitest e `npm run verify` (`scripts/verify.mjs`): tipos de rotas, tipagem, lint, formatação, testes e build, em sequência, falhando na primeira etapa com erro.
3. **Integração contínua:** `.github/workflows/ci.yml` roda `npm ci` e `npm run verify` em cada push e pull request, Node 22, permissão só de leitura, sem segredos.
4. **Ambiente:** `.env.example` só com nomes. O `.gitignore` bloqueia todo `.env*` exceto `.env.example`. Um teste garante que nenhuma linha do exemplo tem valor.
5. **Tokens de design:** `src/styles/tokens.css` é a fonte única de cores, tipografia, espaçamento e raios. `src/styles/tokens.test.ts` falha se algum arquivo de `src/` usar cor literal (hex, `rgb`, `oklch`...) ou medida solta em classe arbitrária (ex.: `p-[13px]`). O botão gerado pelo shadcn/ui foi ajustado para não usar valores soltos.
6. **Casca da aplicação:** cabeçalho simples, área principal, link "Pular para o conteúdo", tela inicial com o quadro "Próxima ação" (sem menus de módulos). Estados padrão `LoadingState`, `EmptyState` e `ErrorState`, usados por `loading.tsx`, `error.tsx` e `not-found.tsx`.
7. **Acessibilidade:** `src/components/a11y.test.tsx` roda o axe-core (WCAG 2.0/2.1/2.2 A e AA e boas práticas) sobre a casca com a tela inicial e sobre os componentes base. Um controle negativo (`src/test/axe-sanity.test.tsx`) prova que o verificador acusa violações.
8. **Documentação:** `README.md` com o passo a passo para rodar; este arquivo.

### Verificações feitas nesta entrega

- `npm run verify`: passou localmente (30 testes em 5 arquivos).
- Navegador (Chromium, produção local): tela inicial abriu com status 200 e **nenhum erro ou aviso no console**, em computador (1280×800) e celular (Pixel 7). A rota inexistente devolve 404 com a página "Página não encontrada".
- axe-core no navegador real, **incluindo contraste de cor**: nenhuma violação na tela inicial, em computador e celular. Verificação manual, não automatizada no `verify` (ver pendência P7).
- CI no GitHub: ver seção 5.

## 3. Dependências e justificativa

| Pacote | Por quê |
|---|---|
| `next`, `react`, `react-dom` | Projeto base exigido |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | Tipagem estrita |
| `tailwindcss`, `@tailwindcss/turbopack` | Tailwind CSS; o carregador do Turbopack vem do gerador do Next.js 16.5.1 |
| `shadcn`, `@base-ui/react`, `class-variance-authority`, `cn`, `tw-animate-css` | Instalados pelo `shadcn init`: CSS base, primitivas acessíveis, variantes e junção de classes. `lucide-react` foi removido por não ser usado |
| `eslint`, `eslint-config-next` | Lint |
| `prettier`, `eslint-config-prettier` | Formatação sem conflito com o lint |
| `vitest`, `vite` | Testes unitários (`vite` é dependência par do Vitest 5) |
| `jsdom`, `@testing-library/react`, `@testing-library/dom` | Renderizar componentes nos testes |
| `axe-core` | Teste automatizado de acessibilidade |

## 4. O que não foi feito (fora do escopo da Fase 0)

- Nenhuma tabela, função, migration ou papel de banco (`sigem_*`).
- Nenhum código de CPF, INEP, hash ou cifragem. As chaves `CPF_AES_KEY`, `INEP_AES_KEY` e `INEP_HMAC_KEY` só aparecem como nomes reservados em `.env.example`.
- Nenhum módulo de negócio, nenhuma integração com o Lovable, nenhuma publicação na Vercel.
- **Nenhum teste da ADR (1 a 98) foi executado** no PostgreSQL ou no Supabase.

## 5. Integração contínua

Workflow `CI` (`.github/workflows/ci.yml`) no branch `claude/relaxed-hypatia-w75h8b`:

| Commit | Evento | Resultado |
|---|---|---|
| `6d91ae4` | push | **falhou** em `npm run verify`: o `README.md` não estava formatado pelo Prettier |
| `65fe141` | push | passou |
| `65fe141` | pull_request (PR #1) | passou |

A falha foi corrigida em `65fe141` com um commit novo, sem reescrever histórico. Os commits seguintes a este registro também passam pelo CI; o resultado deles fica no PR.

## 6. Pendências

### Segurança e banco (dependem da ADR-001; não decididas nesta fase)

- **P1.** Listas de colunas permitidas (`GRANT` por coluna) das tabelas de saúde, pedagógico, responsável e anexos (ADR §6, §11). O modelo detalhado dessas tabelas não está no repositório.
- **P2.** Nomes concretos das tabelas de frequência e de avaliações (ADR §7, B20).
- **P3.** Política de `INSERT` em `pessoa` para `matricular` (ADR §11).
- **P4.** Matriz completa de testes 1 a 98, sem lacunas: os testes 1 a 82 estão nas versões v3.0 e v3.1 da ADR, que **não estão neste repositório**. É preciso trazê-las antes de reunir a matriz.
- **P5.** Execução dos testes 1 a 98 em PostgreSQL/Supabase real: não executada.
- **P6.** Nomes das variáveis de conexão com o Supabase e com o servidor (`sigem_app_conn`): a ADR não os define; não foram inventados em `.env.example`.

As listas P1 a P4 aparecem na ADR como "entrega da Fase 0", mas `docs/FASE-0.md` proíbe qualquer trabalho de banco nesta fase e o material de base (v3.0 a v3.2 e o modelo detalhado das tabelas) não está disponível. Registradas aqui para decisão, sem solução inventada.

### Outras

- **P7.** Contraste de cor não é verificado no `npm run verify`, porque o jsdom não calcula estilos. Verificado manualmente no navegador (seção 2). Decidir se a Fase 1 inclui teste no navegador (por exemplo, Playwright), o que exige nova dependência.
- **P8.** Paleta de cores: os tokens usam a paleta neutra padrão do shadcn/ui, com `muted-foreground` e `destructive` escurecidos para contraste. Não há identidade visual definida pela Secretaria.
- **P9.** Modo escuro: os tokens existem (`.dark`), mas não há seletor na interface; decidir se entra.
- **P10.** Ícone do site (favicon): o padrão do gerador foi removido; falta o ícone oficial.
- **P11.** Atualização para TypeScript 7 (seção 1).

## P6 — nomes das variáveis de conexão (resolvida em 08/12/2026)

Aprovados por Yulian. Lista em `.env.example`, somente nomes:
- Públicas: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Privadas, só no servidor: `SIGEM_APP_DB_URL` (papel `sigem_app_conn`), `SUPABASE_JWT_ISSUER` (validação do token, B24), `CPF_HMAC_KEY`, `CPF_AES_KEY`, `INEP_HMAC_KEY`, `INEP_AES_KEY`.
- Não há chave de administrador (`service_role`) na lista. A ADR não a usa.
