# Docker 部署快速指南

## 快速开始

### 1. 安装 Docker

**如果遇到 `docker: command not found` 错误，请先安装 Docker。**

**macOS 用户（推荐）：**
- 下载 [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop/)
- 或使用 Homebrew: `brew install --cask docker`

**详细安装指南：** 请查看 [DOCKER_INSTALL.md](./DOCKER_INSTALL.md)

**验证安装：**

```bash
# 检查 Docker 版本
docker --version
docker compose version

# 注意：新版本的 Docker 使用 "docker compose"（有空格）
# 旧版本可能使用 "docker-compose"（有连字符）
# 如果遇到 "command not found"，请使用 "docker compose"
```

### 2. 构建和运行

**最简单的方式（开发环境）：**

```bash
# 一键启动
bun run docker:up

# 访问 http://localhost:3000
```

**生产环境（推荐）：**

```bash
# 创建环境变量文件
cp .env.example .env.production
# 编辑 .env.production 添加你的配置

# 启动生产环境（包含 Nginx）
bun run docker:prod

# 访问 http://localhost (Nginx 代理)
```

## 常用命令

### 使用 npm scripts（推荐）

```bash
# 构建镜像
bun run docker:build

# 运行容器
bun run docker:run

# 启动（后台运行）
bun run docker:up

# 停止
bun run docker:down

# 查看日志
bun run docker:logs

# 生产环境
bun run docker:prod
```

### 使用 Docker 命令

```bash
# 构建
docker build -t fusion-property-assets-elp .

# 运行
docker run -p 3000:3000 fusion-property-assets-elp

# 后台运行
docker run -d -p 3000:3000 --name app --restart unless-stopped fusion-property-assets-elp

# 查看日志
docker logs -f app

# 停止
docker stop app

# 删除
docker rm app
```

### 使用 Docker Compose

```bash
# 启动（推荐使用 npm scripts: bun run docker:up）
docker compose up -d

# 查看日志
docker compose logs -f

# 停止
docker compose down

# 重新构建
docker compose build

# 生产环境
docker compose -f docker-compose.prod.yml up -d
```

**注意**：新版本的 Docker（20.10+）使用 `docker compose`（有空格），旧版本可能使用 `docker-compose`（有连字符）。如果遇到命令未找到错误，请确保使用正确的命令格式。

## 环境变量

创建 `.env.production` 文件：

```env
NODE_ENV=production
PORT=3000
# 添加你的环境变量
```

## 文件说明

- `Dockerfile` - Docker 镜像构建文件
- `docker-compose.yml` - 开发环境配置
- `docker-compose.prod.yml` - 生产环境配置（包含 Nginx）
- `.dockerignore` - Docker 构建时忽略的文件
- `nginx.docker.conf` - Docker 中的 Nginx 配置

## 故障排查

> 💡 **遇到 `docker-compose: command not found` 错误？**  
> 新版本的 Docker 使用 `docker compose`（有空格）而不是 `docker-compose`（有连字符）。  
> 详细解决方案请查看 [DOCKER_TROUBLESHOOTING.md](./DOCKER_TROUBLESHOOTING.md)

### 端口被占用

```bash
# 检查端口占用
lsof -i :3000

# 修改 docker-compose.yml 中的端口映射
ports:
  - "3001:3000"  # 改为其他端口
```

### 构建失败

```bash
# 清理并重新构建
docker compose down
docker compose build --no-cache
docker compose up -d
```

### 查看容器日志

```bash
# 查看所有日志
docker compose logs

# 实时查看
docker compose logs -f

# 查看特定服务
docker compose logs app
```

### 进入容器调试

```bash
# 进入运行中的容器
docker exec -it fusion-property-assets-elp sh

# 或使用 docker compose
docker compose exec app sh
```

## 生产环境建议

1. **使用生产配置**：`docker-compose.prod.yml`
2. **配置环境变量**：使用 `.env.production`
3. **启用 Nginx**：提供反向代理和 SSL
4. **设置资源限制**：已在配置中设置
5. **配置日志轮转**：已在配置中设置
6. **使用健康检查**：监控容器状态

## 部署到云平台

### Docker Hub

```bash
# 登录
docker login

# 标记镜像
docker tag fusion-property-assets-elp your-username/fusion-property-assets-elp:latest

# 推送
docker push your-username/fusion-property-assets-elp:latest
```

### 其他平台

- **AWS ECS**: 使用 ECR 存储镜像
- **Google Cloud Run**: 直接部署容器
- **Azure Container Instances**: 快速部署
- **DigitalOcean App Platform**: 支持 Docker
- **Railway**: 支持 Dockerfile

更多详细信息请查看：
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 完整部署指南
- [DOCKER_TROUBLESHOOTING.md](./DOCKER_TROUBLESHOOTING.md) - 故障排查指南
