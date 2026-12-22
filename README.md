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
- `src/components/Hero.tsx`: abertura. Ao rolar, o orbe sobe e vira a fonte de luz do primeiro capítulo.
- `src/components/Light.tsx`: círculos de luz dos capítulos e o título deles (`ChapterTitle`).
- `src/components/Scene.tsx`: molde das cenas de projeto (título, três legendas e o que se move na frente da luz).
- `src/components/Cofre.tsx`, `Sportsbook.tsx` e `Muevy.tsx`: as três cenas de projeto.
- `src/components/Gallery.tsx`: cartões dos outros projetos.
- `src/components/Numbers.tsx`: capítulo dos números, um de cada vez.
- `src/components/Sections.tsx`: experiência, sobre, contato e rodapé.
- `src/lib/scene.ts`: progresso da rolagem dentro de cada cena.
- `src/components/Orb.tsx`: orbe que segue o cursor com o olhar, pisca e reage ao clique. O humor dele vem de `src/lib/mood.ts`.
- `src/components/HowItWorks.tsx` e `src/lib/snippets.ts`: botões que explicam, com código, as letras e o orbe.
- `src/components/ProjectArt.tsx`: desenhos dos projetos e das cartas em SVG.
- `src/components/CommandPalette.tsx`: paleta de comandos (Ctrl/⌘ + K), carregada só quando é aberta.
- `src/components/Psalm139.tsx`: Salmo 139. Abre ao digitar 1, 3, 9, ao clicar no 139 do rodapé ou pela paleta.
- `src/styles.css`: cores dos temas claro e escuro (sobrescrevem as do HeroUI), cores dos capítulos (classes `light-*`), largura da página (`wrap`) e animações.

## Como mudar o conteúdo

- **Novo projeto:** adicione um item em `projects`, em `content.ts`, com um `id` novo em `ProjectId` e uma cor em `hue`, e o desenho dele em `ProjectArt.tsx`. Os que têm cena própria ficam em `cofre`, `sportsbook` e `muevy`.
- **Nova experiência:** adicione um item em `jobs`. A página `/work/<slug>` passa a existir sozinha.
- **Textos:** todo texto tem uma versão `pt` e uma `en`.

## Animações

As cenas animam só `transform`, `opacity` e `clipPath`, que não mexem no layout. Quem pede menos movimento no sistema (`prefers-reduced-motion`) vê uma versão parada de cada capítulo.

O navegador cuida sozinho das animações de `opacity` e `clipPath` ligadas à rolagem. Por isso, as faixas delas ficam sempre entre 0 e 1.

## Publicação

O `vercel.json` define o build da Vercel e manda todas as rotas para o `index.html`.
