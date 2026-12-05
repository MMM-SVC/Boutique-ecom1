import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import path from 'node:path';

/**
 * Base SQLite de test vierge (prisma/test.db, jamais la base de dev ni de prod),
 * reconstruite à partir des migrations versionnées.
 */
export default function setup() {
  const file = path.resolve(__dirname, '../prisma/test.db');
  rmSync(file, { force: true });
  rmSync(`${file}-journal`, { force: true });
  execSync('npx prisma migrate deploy', { env: { ...process.env, DATABASE_URL: 'file:./test.db' }, stdio: 'ignore' });
}
