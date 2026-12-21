const isWindows = process.platform === 'win32'

const apps = [
  {
    name: "supermarket-backend",
    script: "node",
    args: "dist/src/index.js",
    cwd: "./backend",
    instances: 1,
    exec_mode: "fork",
    env: {
      NODE_ENV: "production",
      PORT: process.env.PORT || 3000
      // 敏感配置（AUTH_SECRET、MAIL_*、DB_PATH）请通过 backend/.env 设置，
      // 不要写入本文件；.env 已被 .gitignore 排除。
    }
  },
  {
    name: "supermarket-caddy",
    script: process.env.CADDY_BIN || (isWindows ? "./caddy.exe" : "caddy"),
    args: "run",
    cwd: "./"
  }
]

// 只有在设置了 TUNNEL_TOKEN 时才启动 Cloudflare Tunnel，避免未配置时反复重启
if (process.env.TUNNEL_TOKEN) {
  apps.push({
    name: "supermarket-tunnel",
    script: process.env.CLOUDFLARED_BIN || (isWindows ? "./cloudflared.exe" : "cloudflared"),
    args: "tunnel run",
    cwd: "./",
    env: {
      TUNNEL_TOKEN: process.env.TUNNEL_TOKEN
    }
  })
}

module.exports = { apps };
