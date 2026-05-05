import { getDb } from '../lib/db'
import { randomUUID } from 'crypto'

const db = getDb()

const invites = [
  { email: 'rohit@mydigitalagency.co', code: 'MDA-ROHIT-2026' },
  { email: 'pranesh@mydigitalagency.co', code: 'MDA-PRANESH-2026' },
  { email: 'anand@decisionos.dev', code: 'MDA-ANAND-2026' },
]

for (const { email } of invites) {
  db.prepare('DELETE FROM invites WHERE email = ?').run(email)
}

for (const { email, code } of invites) {
  db.prepare('INSERT INTO invites (id, email, code, used) VALUES (?, ?, ?, 0)').run(randomUUID(), email, code)
}

console.log('\n✅ Invite codes seeded:\n')
const rows = db.prepare('SELECT email, code, used FROM invites ORDER BY created_at ASC').all() as any[]
for (const row of rows) {
  console.log(`  ${row.email.padEnd(35)} → ${row.code}`)
}
console.log('')
