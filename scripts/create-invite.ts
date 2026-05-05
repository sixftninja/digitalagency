import { getDb } from '../lib/db'
import { randomUUID } from 'crypto'

const args = process.argv.slice(2)
const emailFlag = args.indexOf('--email')
if (emailFlag === -1 || !args[emailFlag + 1]) {
  console.error('Usage: npx tsx scripts/create-invite.ts --email someone@example.com')
  process.exit(1)
}

const email = args[emailFlag + 1].toLowerCase()
const year = new Date().getFullYear()
const prefix = email.split('@')[0].toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)
const code = `MDA-${prefix}-${year}`

const db = getDb()
db.prepare('INSERT INTO invites (id, email, code, used) VALUES (?, ?, ?, 0)').run(randomUUID(), email, code)

console.log(`\n✅ Invite created:\n`)
console.log(`  Email: ${email}`)
console.log(`  Code:  ${code}\n`)
