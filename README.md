# Portfólio · Pedro Jorge Fernandes Medeiros

Next.js 16 (App Router) + TypeScript, sem dependências além do próprio Next.
Todas as páginas são estáticas.

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # confere tipos e gera a versão de produção
```

## Onde fica cada conteúdo

Todo o texto do site vem de `src/data/`. Para atualizar, edite só esses arquivos:

| Arquivo | O que controla |
| --- | --- |
| `perfil.ts` | Nome, contatos e os textos que mudam entre os perfis Desenvolvimento e Suporte de TI |
| `projetos.ts` | Projetos, com a ordem de exibição de cada perfil |
| `experiencia.ts` | Estágios e formação |
| `stack.ts` | Tecnologias e ferramentas por área |
| `certificados.ts` | Certificados (tem um modelo comentado no topo do arquivo) |
| `curriculos.ts` | Os dois currículos em PDF |

Os PDFs dos currículos ficam em `public/curriculos/`. Para atualizar, substitua o
arquivo mantendo o mesmo nome.

## Perfil por link

O seletor "Você está contratando para" pode vir pré-selecionado pelo link:

- `/?perfil=dev` abre com foco em desenvolvimento
- `/?perfil=suporte` abre com foco em suporte de TI
- `/curriculos?cv=suporte` abre direto o currículo de suporte

## Loja

`/loja` mostra "Em breve". A loja antiga (ebook e checkout) foi removida desta versão.

## Deploy

O projeto está ligado ao projeto `portfolio` na Vercel.

```bash
vercel deploy          # gera uma URL de prévia, sem mexer na produção
vercel deploy --prod   # publica em produção (myportfolio-pedro.vercel.app)
```
