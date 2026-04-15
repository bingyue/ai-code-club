# AICodeClub

一个基于 `Next.js App Router` 和 `Tailwind CSS` 构建的静态官网项目，面向大众推广 AI 编程课程、实战课和训练营。

## 项目结构

```bash
.
├── src
│   ├── app
│   │   ├── about
│   │   ├── bootcamp
│   │   ├── contact
│   │   ├── courses
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components
│   │   ├── layout
│   │   └── ui
│   └── lib
│       └── site-data.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:3000`。

## 构建静态站

```bash
npm run build
```

项目已开启 `output: "export"`，构建后会输出纯静态文件到 `out/` 目录。

## 部署到 Vercel

1. 将项目推送到 Git 仓库。
2. 打开 [Vercel](https://vercel.com/) 并导入该仓库。
3. Framework Preset 选择 `Next.js`。
4. 保持默认 Build Command 为 `next build`。
5. 点击 Deploy 即可。

如果你只是部署静态产物，也可以将 `out/` 目录作为静态站点输出使用。
