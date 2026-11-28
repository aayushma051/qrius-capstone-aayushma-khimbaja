import { cleanupTestData, closeDb } from './fixtures/db';

export default async function globalTeardown(): Promise<void> {
  await cleanupTestData();
  await closeDb();
}