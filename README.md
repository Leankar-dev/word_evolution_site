# Word Evolution: website

Website do **Word Evolution**, caça-palavras para Android desenvolvido por [Leankar.dev](https://leankar.dev).

- [Baixar na Google Play](https://play.google.com/store/apps/details?id=leankar.dev.word_evolution)
- [Política de privacidade do app](https://leankar-dev.github.io/word_evolution_privacy_policy/)

## Estado

Publicado em <https://wordevolution.leankar.dev>. As páginas existem nos cinco idiomas, com os textos aprovados, e os testes passam no Windows, em Linux e no GitHub Actions.

## O que o site tem

| Área | Descrição |
|---|---|
| Idiomas | português do Brasil, inglês, espanhol, francês e italiano |
| Temas | automático, claro e escuro |
| Demonstração | caça-palavras jogável no navegador, por arraste, dois toques ou teclado; não armazena nem envia dados |
| Como jogar | regras, níveis, dicas, moedas, XP e títulos, com os números do app |
| Demais páginas | perguntas frequentes, suporte e 404 |
| Qualidade | responsivo de 320 a 1440 px, texto a 200% e verificação automática de acessibilidade |

## Tecnologia

| Camada | Escolha |
|---|---|
| Site estático | [Astro](https://astro.build) e TypeScript |
| Estilos | Tailwind CSS |
| Motor do caça-palavras | TypeScript puro, em `src/puzzle/`, com as regras do app |
| Testes | Vitest e Playwright |
| Publicação | GitHub Pages, por GitHub Actions |

## Instalação e comandos

Requer Node 24 (ver `.nvmrc`).

```bash
npm ci
npx playwright install
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento em `http://localhost:4321` |
| `npm run check` | verificação de tipos |
| `npm run build` | verificação de tipos e build em `dist/` |
| `npm run preview` | serve o que está em `dist/` |
| `npm test` | testes de unidade |
| `npm run test:e2e` | testes no Chromium, Firefox e WebKit e jornada em três aparelhos emulados; rode `npm run build` antes |
| `npm run test:linux` | build e todos os testes em um contêiner Linux; precisa do Docker ligado. Para acelerar: `npm run test:linux -- --workers=6` |
| `npm run review` | gera em `docs/REVISAO_<idioma>.md` a planilha de revisão dos textos, mantendo o que já foi anotado |
| `npm run og` | gera em `public/og/` a imagem de compartilhamento de cada idioma; rode ao mudar o texto do topo |
| `npm run icons` | gera os ícones em `public/icons/` e o `favicon.ico` |

O endereço público do site vem da variável `SITE_URL`. Sem ela, o build usa `http://localhost:4321`; no GitHub Actions, o build falha.

## Publicação

O workflow `.github/workflows/deploy.yml` roda a cada push ou pull request na `main`, ou manualmente:

| Etapa | Quando roda | O que faz |
|---|---|---|
| Testes de unidade | sempre | motor, textos, contraste e metadados |
| Navegador | sempre, um processo por navegador | build e testes no Chromium, Firefox e WebKit |
| Build de publicação | só na `main`, com os testes aprovados e a variável `SITE_URL` definida | gera o site com o endereço público |
| Publicação | depois do build | envia o site ao GitHub Pages |

Para publicar em um repositório:

1. Em **Settings → Pages**, escolha **GitHub Actions** como fonte.
2. Informe o domínio próprio na mesma tela e só depois crie o registro `CNAME` no DNS.
3. Em **Settings → Secrets and variables → Actions → Variables**, crie `SITE_URL` com o endereço público.
4. Rode o workflow e, com o certificado emitido, ative **Enforce HTTPS**.

O workflow não usa segredos. Sem `SITE_URL`, só os testes rodam.

## Paridade com o app

O site descreve o app: níveis, recompensas, palavras, telas, vídeo e textos. A cada versão nova do app, confira antes de publicar. Última conferência: 2026-12-28, app 1.1.0+5, política de 23 de dezembro de 2026.

| O que conferir | No app | No site |
|---|---|---|
| Versão | `pubspec.yaml` e a ficha da Play | capturas, vídeo, transcrição e FAQ |
| Níveis (tamanho, quantidade de palavras, direções) | `board_generation_params.dart`, `word_length.dart` | `src/puzzle/levels.ts`; seção de níveis e "Como jogar" em `src/i18n/` |
| Categorias | `assets/dictionaries/`, `assets/icons/` | `categoryIds` em `src/config/game.ts`, `src/assets/categories/`, nomes em `src/i18n/` |
| Palavras da demonstração | `animals.json`, `foods.json` e `sports.json`, nos cinco idiomas | `src/puzzle/words/` e as somas em `src/assets/ORIGIN.md` |
| Moedas e dica | `coin_economy_service.dart` | `victoryRewards.coins` e `hintCost` em `src/config/game.ts` |
| XP e títulos | `level_progress_service.dart`, `player_title.dart` | `victoryRewards.xp` e `titleLevels` em `src/config/game.ts`; nomes em `src/i18n/` |
| Anúncios e consentimento | `lib/features/monetization/`, `settings_form.dart` | privacidade, FAQ e requisitos em `src/i18n/` |
| Política de privacidade | data e âncoras da página publicada | `privacyAnchors` em `src/config/site.ts`, privacidade e FAQ |
| Android mínimo e permissões | build de release | `minimumAndroid` em `src/config/site.ts` e FAQ |
| Idiomas, idioma inicial e nomes de menu | arquivos `.arb` | `src/i18n/`, inclusive o aviso de que o app abre em português |
| Capturas | telas que mudaram | `src/assets/screens/`, `src/config/screens.ts`, `src/assets/ORIGIN.md`, legendas e textos alternativos |
| Vídeo | gravação nova | `public/video/`, `video` em `src/config/site.ts` e transcrição |
| Frases proibidas | recursos novos, compras ou outras plataformas | `tests/forbidden.ts` |

Regras que não mudam sem conferir o app:

- Nada de "sem anúncios", "100% offline", "não coleta dados" ou "nunca se repete".
- Só a plataforma publicada é citada, sem "em breve".
- Enquanto o app não tiver a opção de mudar a escolha sobre anúncios, o site e a política dizem que é preciso limpar os dados do app. Quando a opção existir, ajuste os dois.

Depois de ajustar:

```bash
npm test
npm run build
npm run test:e2e
```

Se o topo da página inicial mudar, rode `npm run og`. Se algum texto mudar, rode `npm run review` e revise os cinco idiomas.

## Convenções

- Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português.
- Nomes no código em inglês; só o texto visível é traduzido.
- Código sem comentários: nomes claros carregam o significado.
- A origem das imagens, do vídeo e das palavras está em `src/assets/ORIGIN.md`.
