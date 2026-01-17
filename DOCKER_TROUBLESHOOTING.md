# Docker 故障排查指南

## 常见问题

### 1. `docker: command not found`

**问题**：执行 `docker` 命令时提示命令未找到。

**原因**：Docker 没有安装或没有添加到 PATH。

**解决方案**：

1. **检查是否已安装但未启动（macOS）**
   ```bash
   # 检查 Docker Desktop 是否在运行
   open /Applications/Docker.app
   ```

2. **安装 Docker**
   - macOS: 查看 [DOCKER_INSTALL.md](./DOCKER_INSTALL.md)
   - Linux: 查看 [DOCKER_INSTALL.md](./DOCKER_INSTALL.md)
   - Windows: 查看 [DOCKER_INSTALL.md](./DOCKER_INSTALL.md)

3. **验证安装**
   ```bash
   docker --version
   ```

### 2. `docker-compose: command not found`

**问题**：执行 `docker-compose` 命令时提示命令未找到。

**原因**：
- Docker Compose V2（新版本）使用 `docker compose`（有空格）而不是 `docker-compose`（有连字符）
- Docker Desktop 默认使用 V2 版本

**解决方案**：

**方案一：使用新命令格式（推荐）**

```bash
# 使用 docker compose（有空格）
docker compose up -d
docker compose down
docker compose logs -f
```

**方案二：安装独立的 docker-compose**

如果你需要使用 `docker-compose`（有连字符），可以单独安装：

```bash
# Linux
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# macOS (使用 Homebrew)
brew install docker-compose

# 验证安装
docker-compose --version
```

**方案三：使用项目中的 npm scripts（最简单）**

项目已配置好所有命令，直接使用：

```bash
bun run docker:up      # 启动
bun run docker:down    # 停止
bun run docker:logs    # 查看日志
bun run docker:prod    # 生产环境
```

### 2. 检查 Docker Compose 版本

```bash
# 检查是否支持新格式
docker compose version

# 如果显示版本信息，说明支持新格式，使用 "docker compose"
# 如果显示错误，可能需要安装或使用 "docker-compose"
```

### 3. 创建别名（可选）

如果你习惯使用 `docker-compose`，可以创建别名：

```bash
# 添加到 ~/.bashrc 或 ~/.zshrc
alias docker-compose='docker compose'

# 重新加载配置
source ~/.bashrc  # 或 source ~/.zshrc
```

### 4. 其他常见问题

#### 端口被占用

```bash
# 检查端口占用
lsof -i :3000

# 修改 docker-compose.yml 中的端口
ports:
  - "3001:3000"  # 改为其他端口
```

#### 权限问题

```bash
# Linux 上可能需要添加用户到 docker 组
sudo usermod -aG docker $USER
# 重新登录后生效
```

#### 构建失败

```bash
# 清理并重新构建
docker compose down
docker compose build --no-cache
docker compose up -d
```

#### 查看详细错误

```bash
# 查看构建日志
docker compose build

# 查看容器日志
docker compose logs -f app

# 查看所有服务状态
docker compose ps
```

## 推荐做法

1. **使用项目提供的 npm scripts**：最简单，无需担心命令格式
2. **使用 `docker compose`**：新版本标准，未来趋势
3. **检查 Docker 版本**：确保使用最新版本

## 快速参考

| 旧命令 | 新命令 | npm script |
|--------|--------|------------|
| `docker-compose up` | `docker compose up` | `bun run docker:up` |
| `docker-compose down` | `docker compose down` | `bun run docker:down` |
| `docker-compose logs` | `docker compose logs` | `bun run docker:logs` |
| `docker-compose build` | `docker compose build` | `bun run docker:build` |
