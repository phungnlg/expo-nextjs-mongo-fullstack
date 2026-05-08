import { MongoClient, type Db } from 'mongodb';

let cached: { client?: MongoClient; db?: Db } = {};

export async function mongoDb(): Promise<Db> {
  if (cached.db) return cached.db;
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB ?? 'app';
  if (!uri) throw new Error('MONGODB_URI not set');
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);
  cached = { client, db };
  return db;
}
