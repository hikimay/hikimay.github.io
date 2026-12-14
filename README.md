# hikimay.github.io

https://hikimay.github.io/ のソースです（Astro）。

## ローカルで確認する

Docker を使います（Node.js 24 があれば `npm install && npm run dev` でも動きます）。

```bash
docker run --rm -it -v "$PWD":/app -w /app -p 4321:4321 node:24-slim \
  sh -c "npm install && npm run dev -- --host 0.0.0.0"
```

ブラウザで http://localhost:4321 を開きます。Docker Compose がある環境では `docker compose up` でも起動できます。

## 公開前にビルドを確認する

```bash
docker run --rm -v "$PWD":/app -w /app node:24-slim sh -c "npm ci && npm run build"
```

## 公開する

`main` に push すると、GitHub Actions がビルドして GitHub Pages に公開します。

## 主な編集場所

| 内容 | ファイル |
| --- | --- |
| トップページ | `src/pages/index.astro` |
| About / News / Publications | `src/pages/*.md` |
| 投稿 | `src/content/blog/*.md` |
| サイト名・SNS リンク | `src/config.ts` |
| 数式マクロ | `katex-macros.mjs` |

## クレジット

[AstroPaper](https://github.com/satnaing/astro-paper)（Sat Naing、MIT License、`LICENSE` を参照）をもとにしています。
