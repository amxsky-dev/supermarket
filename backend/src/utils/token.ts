import { createHmac, timingSafeEqual } from 'node:crypto'

// 登录 Token：HMAC-SHA256 签名，无状态；密钥来自环境变量 AUTH_SECRET
const AUTH_SECRET = process.env.AUTH_SECRET
if (!AUTH_SECRET) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('[AUTH] 生产环境必须设置 AUTH_SECRET')
  }
  console.warn('[AUTH] AUTH_SECRET 未设置，使用开发临时密钥；生产部署前请配置')
}
const tokenSecret = AUTH_SECRET || 'supermarket-dev-only-secret-change-me'

export interface TokenPayload {
  id: number
  username: string
  role: string
  exp: number
}

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 天

export function signToken(user: { id: number; username: string; role: string }): string {
  const payload: TokenPayload = {
    id: user.id,
    username: user.username,
    role: user.role,
    exp: Date.now() + TOKEN_TTL_MS
  }
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const signature = createHmac('sha256', tokenSecret).update(body).digest('base64url')
  return `${body}.${signature}`
}

export function verifyToken(token: string): TokenPayload | null {
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [body, signature] = parts
  const expected = createHmac('sha256', tokenSecret).update(body).digest('base64url')
  const actualBuf = Buffer.from(signature)
  const expectedBuf = Buffer.from(expected)
  if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) return null
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as TokenPayload
    if (!payload || typeof payload.id !== 'number' || typeof payload.exp !== 'number') return null
    if (payload.exp < Date.now()) return null
    return payload
  } catch {
    return null
  }
}
