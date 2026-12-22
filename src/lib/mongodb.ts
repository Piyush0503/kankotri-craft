import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export async function getMongoDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return null;
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 6000,
      connectTimeoutMS: 6000,
    });
    globalForMongo._mongoClientPromise = client.connect();
  }

  const connectedClient = await globalForMongo._mongoClientPromise;
  const dbName = process.env.MONGODB_DB || "kankotri_crafts";
  return connectedClient.db(dbName);
}
