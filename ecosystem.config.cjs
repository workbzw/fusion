module.exports = {
  apps: [
    {
      name: 'fusion-property-assets-elp',
      script: 'node_modules/.bin/next',
      args: 'start',
      instances: 2, // 根据 CPU 核心数调整，或使用 'max' 自动检测
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      autorestart: true,
      max_memory_restart: '1G',
      // 健康检查
      watch: false,
      ignore_watch: ['node_modules', '.next', 'logs'],
    },
  ],
};
