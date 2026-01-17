# Docker 安装指南

## macOS 安装（推荐方式）

### 方式一：使用 Docker Desktop（最简单）

1. **下载 Docker Desktop**
   - 访问 [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop/)
   - 或直接下载：[Intel 芯片](https://desktop.docker.com/mac/main/amd64/Docker.dmg) | [Apple Silicon (M1/M2/M3)](https://desktop.docker.com/mac/main/arm64/Docker.dmg)

2. **安装**
   - 双击下载的 `.dmg` 文件
   - 将 Docker 图标拖拽到 Applications 文件夹
   - 打开 Applications 文件夹，双击 Docker 图标启动

3. **首次启动**
   - 首次启动需要输入管理员密码
   - 等待 Docker 启动完成（菜单栏会显示 Docker 图标）

4. **验证安装**
   ```bash
   docker --version
   docker compose version
   ```

### 方式二：使用 Homebrew（命令行方式）

```bash
# 安装 Homebrew（如果还没有）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 使用 Homebrew 安装 Docker Desktop
brew install --cask docker

# 启动 Docker Desktop
open /Applications/Docker.app

# 验证安装
docker --version
docker compose version
```

### 方式三：使用 Colima（轻量级替代方案）

Colima 是一个轻量级的 Docker 运行时，不需要 Docker Desktop：

```bash
# 安装 Colima
brew install colima docker docker-compose

# 启动 Colima
colima start

# 验证
docker --version
docker compose version
```

## Linux 安装

### Ubuntu/Debian

```bash
# 更新包索引
sudo apt update

# 安装依赖
sudo apt install ca-certificates curl gnupg lsb-release

# 添加 Docker 官方 GPG 密钥
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# 设置仓库
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 安装 Docker Engine
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io docker-compose-plugin

# 启动 Docker
sudo systemctl start docker
sudo systemctl enable docker

# 将当前用户添加到 docker 组（避免每次使用 sudo）
sudo usermod -aG docker $USER

# 重新登录或执行
newgrp docker

# 验证安装
docker --version
docker compose version
```

### CentOS/RHEL

```bash
# 安装依赖
sudo yum install -y yum-utils

# 添加 Docker 仓库
sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo

# 安装 Docker
sudo yum install docker-ce docker-ce-cli containerd.io docker-compose-plugin

# 启动 Docker
sudo systemctl start docker
sudo systemctl enable docker

# 将用户添加到 docker 组
sudo usermod -aG docker $USER
newgrp docker

# 验证
docker --version
docker compose version
```

## Windows 安装

1. **下载 Docker Desktop**
   - 访问 [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)
   - 下载并运行安装程序

2. **系统要求**
   - Windows 10 64-bit: Pro, Enterprise, or Education (Build 15063+)
   - 或 Windows 11 64-bit
   - 启用 WSL 2 功能

3. **安装步骤**
   - 运行安装程序
   - 按照向导完成安装
   - 重启计算机（如果需要）
   - 启动 Docker Desktop

4. **验证**
   ```bash
   docker --version
   docker compose version
   ```

## 验证安装

安装完成后，运行以下命令验证：

```bash
# 检查 Docker 版本
docker --version
# 应该显示类似：Docker version 24.0.0, build ...

# 检查 Docker Compose 版本
docker compose version
# 应该显示类似：Docker Compose version v2.20.0

# 测试运行
docker run hello-world
```

## 常见问题

### macOS: "Docker.app 无法打开，因为无法验证开发者"

1. 打开"系统设置" > "隐私与安全性"
2. 找到 Docker 相关提示，点击"仍要打开"
3. 或者在终端执行：
   ```bash
   sudo xattr -rd com.apple.quarantine /Applications/Docker.app
   ```

### Linux: "permission denied" 错误

将用户添加到 docker 组：
```bash
sudo usermod -aG docker $USER
newgrp docker
```

### Docker Desktop 启动失败

1. 检查系统要求是否满足
2. 重启 Docker Desktop
3. 查看 Docker Desktop 日志
4. 尝试重置 Docker Desktop 设置

### 网络问题（国内用户）

如果下载速度慢，可以使用镜像源：

**macOS (Homebrew):**
```bash
# 设置 Homebrew 镜像
export HOMEBREW_BREW_GIT_REMOTE="https://mirrors.tuna.tsinghua.edu.cn/git/homebrew/brew.git"
export HOMEBREW_CORE_GIT_REMOTE="https://mirrors.tuna.tsinghua.edu.cn/git/homebrew/homebrew-core.git"
```

**Linux (Docker):**
```bash
# 配置 Docker 镜像加速器（阿里云、腾讯云等）
sudo mkdir -p /etc/docker
sudo tee /etc/docker/daemon.json <<-'EOF'
{
  "registry-mirrors": [
    "https://your-mirror-url"
  ]
}
EOF
sudo systemctl daemon-reload
sudo systemctl restart docker
```

## 安装后下一步

安装完成后，你可以：

1. **验证安装**：
   ```bash
   docker --version
   docker compose version
   ```

2. **开始使用项目**：
   ```bash
   # 进入项目目录
   cd /path/to/fusion-property-assets-elp
   
   # 启动 Docker 容器
   bun run docker:up
   ```

3. **查看项目文档**：
   - [DOCKER.md](./DOCKER.md) - Docker 使用指南
   - [DEPLOYMENT.md](./DEPLOYMENT.md) - 部署指南

## 卸载 Docker

### macOS

```bash
# 使用 Homebrew 安装的
brew uninstall --cask docker

# 手动安装的
# 删除应用程序
rm -rf /Applications/Docker.app
# 删除数据
rm -rf ~/.docker
```

### Linux

```bash
# Ubuntu/Debian
sudo apt purge docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo rm -rf /var/lib/docker
sudo rm -rf /var/lib/containerd
```

## 资源链接

- [Docker 官方文档](https://docs.docker.com/)
- [Docker Desktop 下载](https://www.docker.com/products/docker-desktop/)
- [Docker Compose 文档](https://docs.docker.com/compose/)
