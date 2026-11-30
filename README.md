# 天马要行空的个人网站

Built with [Valaxy](https://valaxy.site/) and the [Yun theme](https://valaxy.site/themes/yun), and published through GitHub Pages.

## Update content

- Edit `site.config.ts` for the site title and personal details.
- Edit `pages/index.md` and `pages/about/index.md` for the home and About pages.
- Add projects under `pages/projects/`.
- Add articles under `pages/posts/`.
- Edit `pages/cv.md` for the résumé.

## Article format

Create a Markdown file such as `pages/posts/first-post.md`:

```md
---
layout: post
title: 文章标题
date: 2026-11-30 12:00:00
categories:
  - 随笔
tags:
  - 学习
excerpt: 用一两句话概括这篇文章。
---

从这里开始写正文。
```

The Yun theme displays posts as cards with the title, publication date, reading information, and excerpt. Pushing the Markdown file to `master` automatically publishes it.

## Local preview

```sh
pnpm install
pnpm dev
```

Pushing changes to `master` automatically builds and deploys the site.
