import mongoose from "mongoose";

import { env } from "@/lib/config/env";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export async function connectMongo() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!env.mongodbUri) {
    throw new Error("MONGODB_URI is not defined.");
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(env.mongodbUri, {
      dbName: "hsclub",
      maxPoolSize: 12,
      minPoolSize: 2,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
