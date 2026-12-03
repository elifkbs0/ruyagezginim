import "dotenv/config";
import { createClient } from "@libsql/client";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL || DATABASE_URL.startsWith("file:")) {
  console.error("HATA: Turso DATABASE_URL'si gerekli (libsql:// ile başlamalı)");
  process.exit(1);
}

const url = DATABASE_URL.split("?authToken=")[0];
const authToken = DATABASE_URL.split("?authToken=")[1];

const client = createClient({ url, authToken });

const statements = [
  // Eski tabloları sil
  "DROP TABLE IF EXISTS PriceHistory",
  "DROP TABLE IF EXISTS PlatformListing",
  "DROP TABLE IF EXISTS SearchLog",
  "DROP TABLE IF EXISTS Product",

  // Yeni tabloları oluştur
  `CREATE TABLE IF NOT EXISTS DreamCategory (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    icon TEXT,
    description TEXT
  )`,

  `CREATE TABLE IF NOT EXISTS Dream (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    keyword TEXT NOT NULL,
    summary TEXT NOT NULL,
    generalMeaning TEXT NOT NULL,
    islamicMeaning TEXT,
    psychMeaning TEXT,
    positiveSign INTEGER NOT NULL DEFAULT 1,
    categoryId TEXT NOT NULL,
    viewCount INTEGER NOT NULL DEFAULT 0,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL,
    FOREIGN KEY (categoryId) REFERENCES DreamCategory(id)
  )`,

  `CREATE TABLE IF NOT EXISTS Horoscope (
    id TEXT PRIMARY KEY NOT NULL,
    sign TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    content TEXT NOT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL
  )`,
];

async function run() {
  console.log("Migration başlıyor...");
  for (const stmt of statements) {
    await client.execute(stmt);
    const preview = stmt.slice(0, 60).replace(/\s+/g, " ");
    console.log("✓", preview);
  }
  console.log("\n✅ Migration tamamlandı!");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
