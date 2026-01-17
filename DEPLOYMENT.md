# 部署指南

本项目是一个 Next.js 应用，可以直接部署到各种服务器环境。

## 部署方案

### 方案一：使用 PM2（推荐用于 VPS/独立服务器）

PM2 是一个 Node.js 进程管理器，可以保持应用持续运行，并在崩溃时自动重启。

#### 1. 安装 PM2

```bash
# 使用 bun 全局安装
bun add -g pm2

# 或使用 npm
npm install -g pm2
```

#### 2. 构建项目

```bash
# 安装依赖
bun install

# 构建生产版本
bun run build
```

#### 3. 启动应用

```bash
# 使用 PM2 启动
bun run start:pm2

# 或直接使用 PM2 命令
pm2 start ecosystem.config.cjs

# 查看状态
pm2 status

# 查看日志
pm2 logs

# 停止应用
pm2 stop ecosystem.config.cjs

# 重启应用
pm2 restart ecosystem.config.cjs
```

#### 4. 设置 PM2 开机自启

```bash
# 生成启动脚本
pm2 startup

# 保存当前 PM2 进程列表
pm2 save
```

### 方案二：使用 Nginx 作为反向代理（推荐）

使用 Nginx 作为反向代理可以提供更好的性能和安全性。

#### 1. 安装 Nginx

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nginx

# CentOS/RHEL
sudo yum install nginx
```

#### 2. 配置 Nginx

创建配置文件 `/etc/nginx/sites-available/fusion-property-assets-elp`：

```nginx
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名

    # 如果需要 HTTPS，取消下面的注释并配置 SSL
    # listen 443 ssl;
    # ssl_certificate /path/to/cert.pem;
    # ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 3. 启用配置

```bash
# 创建符号链接
sudo ln -s /etc/nginx/sites-available/fusion-property-assets-elp /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx
```

### 方案三：使用 Docker（推荐用于容器化部署）

Docker 部署提供了环境一致性、易于扩展和管理的优势。项目已包含完整的 Docker 配置。

#### 前置要求

- 安装 [Docker](https://www.docker.com/get-started) (版本 20.10+)
- 安装 [Docker Compose](https://docs.docker.com/compose/install/) (版本 2.0+)

#### 方式一：使用 Docker Compose（推荐）

**开发环境：**

```bash
# 构建并启动容器
bun run docker:up

# 或者使用 docker compose 命令（注意：新版本使用空格，不是连字符）
docker compose up -d

# 查看日志
bun run docker:logs
# 或
docker compose logs -f

# 停止容器
bun run docker:down
# 或
docker compose down
```

**生产环境：**

```bash
# 使用生产环境配置（包含 Nginx）
bun run docker:prod

# 或手动指定配置文件
docker compose -f docker-compose.prod.yml up -d

# 查看日志
docker compose -f docker-compose.prod.yml logs -f

# 停止
docker compose -f docker-compose.prod.yml down
```
```

#### 方式二：直接使用 Docker

```bash
# 构建镜像
bun run docker:build
# 或
docker build -t fusion-property-assets-elp .

# 运行容器
bun run docker:run
# 或
docker run -p 3000:3000 --name fusion-property-assets-elp fusion-property-assets-elp

# 后台运行
docker run -d -p 3000:3000 --name fusion-property-assets-elp --restart unless-stopped fusion-property-assets-elp

# 查看运行中的容器
docker ps

# 查看日志
docker logs -f fusion-property-assets-elp

# 停止容器
docker stop fusion-property-assets-elp

# 删除容器
docker rm fusion-property-assets-elp
```

#### 环境变量配置

**方式一：使用 .env 文件**

创建 `.env.production` 文件（不要提交到 Git）：

```env
NODE_ENV=production
PORT=3000
# 添加其他环境变量
# DATABASE_URL=your_database_url
# API_KEY=your_api_key
```

在 `docker-compose.prod.yml` 中会自动加载 `.env.production` 文件。

**方式二：在 docker-compose.yml 中直接设置**

编辑 `docker-compose.yml` 的 `environment` 部分。

**方式三：使用 docker run 命令**

```bash
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  -e DATABASE_URL=your_database_url \
  fusion-property-assets-elp
```

#### Docker 镜像优化

项目已配置多阶段构建，优化了镜像大小：
- **deps 阶段**：仅安装依赖
- **builder 阶段**：构建应用
- **runner 阶段**：仅包含运行时需要的文件

最终镜像大小约为 200-300MB（取决于依赖）。

#### 使用 Nginx 反向代理（生产环境）

`docker-compose.prod.yml` 已包含 Nginx 服务配置：

1. 确保 `nginx.docker.conf` 文件存在
2. 运行生产环境配置：`bun run docker:prod`
3. 应用将在 3000 端口运行，Nginx 在 80/443 端口

#### 常用 Docker 命令

```bash
# 查看镜像
docker images

# 查看容器
docker ps -a

# 进入容器
docker exec -it fusion-property-assets-elp sh

# 查看容器资源使用
docker stats fusion-property-assets-elp

# 清理未使用的镜像和容器
docker system prune -a

# 重新构建（不使用缓存）
docker compose build --no-cache
```

#### 部署到 Docker 托管平台

- **Docker Hub**: 推送镜像后可在任何支持 Docker 的平台运行
- **AWS ECS/Fargate**: 容器化部署
- **Google Cloud Run**: 无服务器容器
- **Azure Container Instances**: 快速部署
- **阿里云容器服务**: 国内云平台

### 方案四：部署到云平台

#### Vercel（最简单，Next.js 官方推荐）

1. 将代码推送到 GitHub/GitLab
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动部署完成

#### 其他平台

- **Railway**: 支持自动部署，配置简单
- **Render**: 提供免费 tier，支持自动部署
- **DigitalOcean App Platform**: 支持自动部署和扩展
- **AWS Amplify**: AWS 的托管服务
- **阿里云/腾讯云**: 国内云平台，支持多种部署方式

## 环境变量

创建 `.env.production` 文件（不要提交到 Git）：

```env
NODE_ENV=production
PORT=3000
# 添加其他必要的环境变量
```

## 生产环境优化

### 1. 更新 Next.js 配置

在 `next.config.ts` 中可以添加生产环境优化：

```typescript
const nextConfig: NextConfig = {
  // 启用输出独立模式（用于 Docker）
  output: 'standalone', // 可选
  
  // 压缩
  compress: true,
  
  // 其他优化选项...
};
```

### 2. 性能监控

考虑添加性能监控工具：
- **Sentry**: 错误追踪
- **Vercel Analytics**: 性能分析
- **LogRocket**: 用户会话重放

## 部署检查清单

- [ ] 安装所有依赖 (`bun install`)
- [ ] 构建生产版本 (`bun run build`)
- [ ] 配置环境变量
- [ ] 设置进程管理器（PM2）
- [ ] 配置反向代理（Nginx，可选）
- [ ] 配置防火墙规则
- [ ] 设置域名和 SSL 证书（可选）
- [ ] 配置日志轮转
- [ ] 设置监控和告警

## 常用命令

```bash
# 开发环境
bun dev

# 构建
bun run build

# 生产环境启动
bun run start

# PM2 管理
bun run start:pm2
bun run stop:pm2
bun run restart:pm2

# 查看日志
pm2 logs
tail -f logs/pm2-out.log
```

## 故障排查

1. **应用无法启动**: 检查端口是否被占用，查看 PM2 日志
2. **502 Bad Gateway**: 检查 Next.js 应用是否在运行，检查 Nginx 配置
3. **内存不足**: 调整 PM2 的 `max_memory_restart` 配置
4. **构建失败**: 检查 Node.js 版本，确保依赖安装完整

## 安全建议

1. 使用 HTTPS（Let's Encrypt 免费证书）
2. 配置防火墙，只开放必要端口
3. 定期更新依赖包
4. 使用环境变量存储敏感信息
5. 配置适当的 CORS 策略
6. 启用安全响应头
