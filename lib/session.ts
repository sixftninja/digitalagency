// Edge-compatible signed cookie helpers (uses Web Crypto API, no Node.js builtins)

const encoder = new TextEncoder()

function hexToUint8Array(hex: string): Uint8Array {
  const pairs = hex.match(/.{2}/g) ?? []
  return new Uint8Array(pairs.map(b => parseInt(b, 16)))
}

function uint8ArrayToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

async function getKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}

function getSecret(): string {
  return process.env.ANTHROPIC_API_KEY ?? 'dev-secret'
}

// Returns signed cookie value: token|expiresAt|signature
export async function signSessionCookie(token: string, expiresAt: string): Promise<string> {
  const payload = `${token}:${expiresAt}`
  const key = await getKey(getSecret())
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  return `${token}|${expiresAt}|${uint8ArrayToHex(sig)}`
}

// Returns the raw DB token if cookie is valid and not expired, otherwise null
export async function verifySessionCookie(cookieValue: string): Promise<string | null> {
  try {
    const lastPipe = cookieValue.lastIndexOf('|')
    const secondLastPipe = cookieValue.lastIndexOf('|', lastPipe - 1)
    if (secondLastPipe === -1) return null

    const token = cookieValue.substring(0, secondLastPipe)
    const expiresAt = cookieValue.substring(secondLastPipe + 1, lastPipe)
    const sig = cookieValue.substring(lastPipe + 1)

    if (new Date(expiresAt) < new Date()) return null

    const payload = `${token}:${expiresAt}`
    const key = await getKey(getSecret())
    const sigBytes = hexToUint8Array(sig)
    const valid = await crypto.subtle.verify('HMAC', key, sigBytes.buffer as ArrayBuffer, encoder.encode(payload))
    return valid ? token : null
  } catch {
    return null
  }
}

// Extract token from cookie without verifying (used for logout)
export function extractToken(cookieValue: string): string {
  const secondLastPipe = cookieValue.lastIndexOf('|', cookieValue.lastIndexOf('|') - 1)
  return secondLastPipe === -1 ? cookieValue : cookieValue.substring(0, secondLastPipe)
}
