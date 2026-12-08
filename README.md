# SIGEM v3

Sistema Integrado de Gestão Escolar Municipal — Secretaria Municipal de Educação de Itaperuna/RJ.

Este repositório é o SIGEM novo. O projeto anterior (`psicofilos96-prog/s.i.g.e.m`) fica apenas como referência do que evitar.

## Estado atual

- Fase 0 (fundação) implementada: projeto base, qualidade, CI, tokens de design, casca da aplicação e testes de acessibilidade. Detalhes e pendências em [`docs/STATUS.md`](docs/STATUS.md).
- Nenhum módulo de negócio, nenhuma tabela e nenhuma migration de banco.
- Arquitetura de referência: [`docs/ADR-001-v3.4.md`](docs/ADR-001-v3.4.md). Instruções da fase: [`docs/FASE-0.md`](docs/FASE-0.md).
- Nenhum teste da ADR foi executado no PostgreSQL nem no Supabase.

## Como rodar

### 1. Pré-requisitos

- [Node.js](https://nodejs.org) 22 ou mais novo (o npm vem junto). Confira com `node -v`.
- [Git](https://git-scm.com).

### 2. Baixar e instalar

```bash
git clone https://github.com/psicofilos96-prog/sigem-v3.git
```

```bash
cd sigem-v3
```

```bash
npm ci
```

`npm ci` instala exatamente as versões registradas em `package-lock.json`.

### 3. Variáveis de ambiente

Nesta fase a aplicação não lê nenhuma variável, então este passo é opcional. O arquivo `.env.example` lista só os nomes reservados. Para preencher localmente, copie-o para `.env.local` (que nunca vai para o repositório):

```bash
cp .env.example .env.local
```

### 4. Abrir no navegador

```bash
npm run dev
```

Acesse <http://localhost:3000>. A tela inicial mostra o cabeçalho "SIGEM" e o quadro "Próxima ação".

Para rodar a versão de produção localmente:

```bash
npm run build
```

```bash
npm start
```

### 5. Verificar antes de enviar

```bash
npm run verify
```

Roda, em sequência, e para na primeira falha:

1. geração dos tipos de rotas (`next typegen`);
2. tipagem (`tsc --noEmit`);
3. lint (`eslint`, sem avisos);
4. formatação (`prettier --check`);
5. testes (`vitest run`), incluindo os de acessibilidade;
6. build (`next build`).

O mesmo comando roda no GitHub Actions em cada push e pull request (`.github/workflows/ci.yml`), sem segredos.

## Outros comandos

| Comando             | O que faz                          |
| ------------------- | ---------------------------------- |
| `npm run typecheck` | Só a tipagem                       |
| `npm run lint`      | Só o lint                          |
| `npm run format`    | Formata os arquivos com o Prettier |
| `npm test`          | Só os testes                       |

## Organização

| Caminho                  | Conteúdo                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `src/app/`               | Rotas (App Router): layout, tela inicial, carregamento, erro e página não encontrada |
| `src/components/shell/`  | Casca: cabeçalho e área principal                                                    |
| `src/components/states/` | Estados padrão: carregamento, vazio e erro                                           |
| `src/components/ui/`     | Componentes base do shadcn/ui                                                        |
| `src/styles/tokens.css`  | Tokens de design (cores, tipografia, espaçamento, raios) — fonte única               |
| `scripts/verify.mjs`     | Checagem local única                                                                 |
| `docs/`                  | ADR, instruções de fase e situação do projeto                                        |
