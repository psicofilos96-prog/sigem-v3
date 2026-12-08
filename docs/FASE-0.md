# Fase 0 do SIGEM v3 — instruções para execução

**Situação atual:** Canônico para a Fase 0. Ler antes de qualquer alteração.

## 1. Contexto

- Este repositório é o SIGEM novo. O projeto `psicofilos96-prog/s.i.g.e.m` é o anterior, feito no Lovable, reprovado por complexidade e travamentos. Ele é só referência do que evitar. Não copie código, regras ou telas dele.
- A arquitetura de referência é `docs/ADR-001-v3.4.md`. Siga-a para decisões de banco e segurança.
- Idioma: interface e textos em português do Brasil. Código e nomes técnicos em inglês quando for o padrão da ferramenta.
- Objetivo da Fase 0: uma fundação simples, testada e pronta para receber módulos. Nenhum módulo de negócio.

## 2. Escopo — o que fazer

1. **Projeto base:** Next.js (App Router), TypeScript em modo estrito, Tailwind CSS e shadcn/ui. Use a versão estável mais recente de cada um e registre as versões exatas no `package.json`.
2. **Qualidade:** ESLint, Prettier, Vitest para testes unitários e um script `npm run verify` que roda tipagem, lint, testes e build, em sequência, e falha se qualquer etapa falhar.
3. **Integração contínua:** GitHub Actions executando `npm run verify` em cada push e pull request. O workflow não usa segredos.
4. **Ambiente:** arquivo `.env.example` com os nomes das variáveis, sem valores. Nenhum arquivo `.env` com valor real vai para o repositório.
5. **Tokens de design:** cores, tipografia, espaçamento e raios definidos em um único arquivo de tokens. Componentes usam os tokens, não valores soltos.
6. **Casca da aplicação:** layout com uma área principal, um cabeçalho simples e uma tela inicial com a próxima ação, sem menus de módulos ainda. Estados padrão de carregamento, vazio e erro.
7. **Acessibilidade:** teste automatizado de acessibilidade para a tela inicial e para os componentes base.
8. **Documentação:** `README.md` atualizado com como rodar o projeto, e `docs/STATUS.md` listando o que foi feito e o que ficou pendente.

## 3. Fora do escopo — não fazer

- Nenhuma tabela, função ou migration de banco de dados.
- Nenhum código de CPF, INEP, hash ou cifragem. Esses itens entram depois, quando os testes da ADR forem executados em um Supabase real.
- Nenhuma criação de papéis de banco (`sigem_*`).
- Nenhum módulo de negócio: matrícula, diário, mapa estatístico, calendário etc.
- Nenhuma integração com o Lovable.
- Nenhuma credencial, chave ou segredo no repositório.
- Nenhuma publicação na Vercel nesta fase.

## 4. Regras de trabalho

- Faça commits pequenos, um por etapa, com mensagem descritiva.
- Não reescreva histórico já enviado.
- Se uma decisão não estiver na ADR ou nestas instruções, pare e registre em `docs/STATUS.md` como pendência. Não decida sozinho itens de segurança, dados ou regras escolares.
- Não crie dependências além das necessárias para o escopo. Justifique cada uma no `docs/STATUS.md`.

## 5. Critérios de aceite

A Fase 0 está concluída quando:

1. `npm run verify` passa localmente, sem erros.
2. O workflow de CI passa no GitHub.
3. A tela inicial abre sem erro no console, em computador e celular.
4. O teste de acessibilidade passa.
5. O `README.md` permite que outra pessoa rode o projeto seguindo só o texto.
6. `docs/STATUS.md` lista: versões usadas, o que foi feito, o que não foi feito, e as pendências de segurança e banco que dependem da ADR.

## 6. Entrega

Ao terminar, informe:
- o endereço do último commit;
- o resultado de `npm run verify`;
- a lista de arquivos criados;
- as pendências registradas em `docs/STATUS.md`.

Não declare que testes de banco ou segurança foram executados. Eles não estão no escopo desta fase.
