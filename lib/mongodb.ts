import { MongoClient, type Db } from "mongodb";

/**
 * Shared MongoDB connection.
 *
 * Reads `MONGODB_URI` (connection string) and `MONGODB_DB` (database name,
 * default "dimitrios") at call time. The client promise is cached on
 * `globalThis` so `next dev` hot reloads and concurrent route handlers reuse
 * a single connection pool.
 */

declare global {
  // eslint-disable-next-line no-var
  var __dimitriosMongoClient: Promise<MongoClient> | undefined;
}

export function mongoConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!globalThis.__dimitriosMongoClient) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    globalThis.__dimitriosMongoClient = client.connect().catch((error) => {
      // Drop the failed attempt so the next request retries instead of
      // re-throwing the same cached rejection forever.
      globalThis.__dimitriosMongoClient = undefined;
      throw error;
    });
  }

  const client = await globalThis.__dimitriosMongoClient;
  return client.db(process.env.MONGODB_DB || "dimitrios");
}
