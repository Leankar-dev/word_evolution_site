# Origem dos arquivos

| Arquivo | Origem | Ajuste |
|---|---|---|
| `brand/leankar.webp` | site do Damas Evolution (vinda do site principal da Leankar.dev) | nenhum; o enquadramento é feito por CSS |
| `brand/app-symbol.webp` | ícone do Word Evolution na Google Play, 512×512 | recorte do símbolo, sem o nome |
| `brand/google-play/*.svg` | selos oficiais da Google Play (site do Damas Evolution) | nenhum |
| `screens/*.webp`, menos as duas abaixo | capturas do app em `docs/google_play/assets/telemovel/` (`02` a `08`), em `pt-BR` | convertidas para WebP sem perda |
| `screens/home.webp`, `screens/light-statistics.webp` | capturas do app 1.1.0+5 em aparelho Android, em 2026-12-28, em `pt-BR` | recortadas em 720×1280, sem as barras do sistema, e convertidas para WebP sem perda |
| `categories/*.webp` | ícones das categorias do app, `assets/icons/` | reduzidos para 144×144 e convertidos para WebP |
| `../../public/video/word-evolution.mp4` | vídeo de apresentação do app (`video_final.mp4`), com trilha original | legenda de 0:04 trocada por "Um tabuleiro novo a cada partida", cena gerada de novo com os scripts do projeto; 1280×720; áudio do arquivo do site principal, sem alteração |
| `../../public/video/word-evolution-poster.jpg` | site principal | nenhum |
| `../../public/favicon.ico`, `../../public/icons/*.png` | `brand/app-symbol.webp`, por `npm run icons` | favicon recortado na letra "W"; o de 512 px é ampliado de 348 px |
| `../../public/og/*.jpg` | gerados por `npm run og`, com os textos e o tabuleiro do site | nenhum |
| fonte Atkinson Hyperlegible Next | pacote `@fontsource/atkinson-hyperlegible-next`, licença SIL OFL 1.1 | só o peso 700, subconjunto latino |

## Palavras da demonstração

`src/puzzle/words/` traz o campo `normalized` de Animais, Comidas e Esportes, com as 50 palavras de cada categoria e na mesma ordem, copiado de `assets/dictionaries/` do app (versão 1.1.0+5, dicionários na versão 1).

A soma é o SHA-256 de três linhas `categoria:PALAVRA,PALAVRA,…`, na ordem `animals`, `foods` e `sports`, separadas por quebra de linha e sem quebra no fim. Foi calculada a partir dos arquivos do app; o teste de unidade a recalcula a partir das listas do site.

| Idioma | SHA-256 |
|---|---|
| `pt-br` | `71266cb29fce1977f39ebe47f75ee1b2f1ab2b7980c43fe9d7b338935f11f48f` |
| `en` | `87aa683aaf881e8284158ed96c495f9964b76e622ca8fb7be3283ca6334384e9` |
| `es` | `86f2736c179f93f2802afe005bef86267ed6537360ba5e0168eed0d4c10226af` |
| `fr` | `7bc71d9ac369e948feb2e8db590152ce008d5c8d00cac9cec478ebc86f1b231d` |
| `it` | `4607d55c6e6f0f2728ea5b3144f1adbfa2991f156a680a3de9e1ccec2c4fb44b` |
