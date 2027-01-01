# Origem dos arquivos

| Arquivo | Origem | Ajuste |
|---|---|---|
| `brand/leankar.webp` | site do Damas Evolution (vinda do site principal da Leankar.dev) | nenhum; o enquadramento é feito por CSS |
| `brand/app-symbol.webp` | ícone do Word Evolution na Google Play, 512×512 | recorte do símbolo, sem o nome |
| `brand/google-play/*.svg` | selos oficiais da Google Play (site do Damas Evolution) | nenhum |
| `screens/*.webp`, menos a abaixo | capturas do app 1.2.0+6 em `docs/google_play/assets/telemovel/` (`01` a `08`), em `pt-BR` | convertidas para WebP sem perda |
| `screens/light-statistics.webp` | captura do app 1.1.0+5 em aparelho Android, em 2026-12-28, em `pt-BR` | recortada em 720×1280, sem as barras do sistema, e convertida para WebP sem perda |
| `categories/*.webp` | ícones das categorias do app, `assets/icons/` | reduzidos para 144×144 e convertidos para WebP |
| `../../public/video/word-evolution.mp4` | vídeo de apresentação do app 1.2.0 (`docs/google_play/videos/video_final.mp4`, no projeto do app), com trilha original; o mesmo de <https://youtu.be/SXVWTWwbxHg> | reduzido para 1280×720 a 30 quadros por segundo |
| `../../public/video/word-evolution-poster.jpg` | quadro do mesmo vídeo, aos 7,7 s | reduzido para 1280×720 |
| `../../public/favicon.ico`, `../../public/icons/*.png` | `brand/app-symbol.webp`, por `npm run icons` | favicon recortado na letra "W"; o de 512 px é ampliado de 348 px |
| `../../public/og/*.jpg` | gerados por `npm run og`, com os textos e o tabuleiro do site | nenhum |
| fonte Atkinson Hyperlegible Next | pacote `@fontsource/atkinson-hyperlegible-next`, licença SIL OFL 1.1 | só o peso 700, subconjunto latino |

## Palavras da demonstração

`src/puzzle/words/` traz o campo `normalized` de Animais, Comidas e Esportes, com as 100 palavras de cada categoria e na mesma ordem, copiado de `assets/dictionaries/` do app (versão 1.2.0+6, dicionários na versão 1).

A soma é o SHA-256 de três linhas `categoria:PALAVRA,PALAVRA,…`, na ordem `animals`, `foods` e `sports`, separadas por quebra de linha e sem quebra no fim. Foi calculada a partir dos arquivos do app; o teste de unidade a recalcula a partir das listas do site.

| Idioma | SHA-256 |
|---|---|
| `pt-br` | `0dbf262ad4dc60f184d3c03dd73acddbce777dbc7fd0b91b98749cdda71e1e80` |
| `en` | `abdd47800d5d11517d307191b9bf5ed7cb276d12a7984848a99fe5aa7571009c` |
| `es` | `d8be8497e5c2352ca8e400db27b55240180a6f77bec3b191423235f202479193` |
| `fr` | `cc8bbabb04bd3b0aaba9cf5c4089776a466874a99a847808b6d24f69f7a89235` |
| `it` | `44c1587885d4f18c50ebc44834ef87db12ae5797188a868e549e929cd6f245f3` |
