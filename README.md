This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install dependencies:

```bash
bun install
```

Then, run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Docker 部署

项目已配置完整的 Docker 支持，可以快速部署：

**首先确保已安装 Docker：**
- 如果遇到 `docker: command not found`，请查看 [DOCKER_INSTALL.md](./DOCKER_INSTALL.md)

**然后启动项目：**

```bash
# 开发环境
bun run docker:up

# 生产环境（包含 Nginx）
bun run docker:prod
```

详细说明请查看：
- [DOCKER.md](./DOCKER.md) - Docker 使用指南
- [DOCKER_INSTALL.md](./DOCKER_INSTALL.md) - Docker 安装指南
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 完整部署指南

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
