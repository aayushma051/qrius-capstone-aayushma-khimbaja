import { Pool, QueryResultRow } from 'pg';
import { PREFIX } from './data';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/dai_hire_me',
});

export async function dbQuery<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await pool.query<T>(sql, params);
  return result.rows;
}

// Removes only data created by tests. Seed data is never touched.
export async function cleanupTestData(): Promise<void> {
  await pool.query('DELETE FROM jobs WHERE title LIKE $1', [`${PREFIX}%`]);
  await pool.query('DELETE FROM users WHERE email LIKE $1', [`${PREFIX}%`]);
}

export async function closeDb(): Promise<void> {
  await pool.end();
}