# nog_139: portfólio do Vinícius Nogueira

https://nog139.com.br

React 19 · TanStack Router (rotas por arquivo) · Tailwind CSS v4 · HeroUI v3 · Motion · Vite

## Como rodar

Precisa do Node 22 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # checa os tipos e gera a pasta dist/
npm run preview    # abre a versão gerada
npm run typecheck  # só a checagem de tipos
```

## Onde fica cada coisa

- `src/lib/content.ts`: todo o conteúdo em português e inglês (experiências, projetos, skills e textos).
- `src/lib/prefs.tsx`: idioma e tema, salvos no navegador.
- `src/routes/`: `/` (página inicial) e `/work/$slug` (detalhe de cada experiência).
- `src/components/Sections.tsx`: projetos, experiência, sobre, contato e rodapé.
- `src/components/Hero.tsx`: abertura da página, com o nome e o orbe.
- `src/components/Orb.tsx`: orbe que segue o cursor com o olhar, pisca e reage ao clique. O humor dele vem de `src/lib/mood.ts`.
- `src/components/ProjectArt.tsx`: desenhos dos projetos em SVG, com as cores do tema.
- `src/components/CommandPalette.tsx`: paleta de comandos (Ctrl/⌘ + K).
- `src/components/Psalm139.tsx`: Salmo 139. Abre ao digitar 1, 3, 9, ao clicar no 139 do rodapé ou pela paleta.
- `src/styles.css`: cores dos temas claro e escuro (sobrescrevem as do HeroUI), largura da página (`wrap`) e animações.

## Como mudar o conteúdo

- **Novo projeto:** adicione um item em `projects`, em `content.ts`, com um `id` novo em `ProjectId`, e o desenho dele em `ProjectArt.tsx`. O primeiro da lista aparece em destaque.
- **Nova experiência:** adicione um item em `jobs`. A página `/work/<slug>` passa a existir sozinha.
- **Textos:** todo texto tem uma versão `pt` e uma `en`.

## Publicação

O `vercel.json` define o build da Vercel e manda todas as rotas para o `index.html`.
