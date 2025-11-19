-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'TWD',
    "material" TEXT,
    "style" TEXT,
    "width" REAL,
    "height" REAL,
    "depth" REAL,
    "weight" REAL,
    "images" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "tags" TEXT,
    "rating" REAL DEFAULT 0,
    "reviews" INTEGER DEFAULT 0,
    "sold" INTEGER DEFAULT 0,
    "shipTo" TEXT,
    "flatPack" BOOLEAN DEFAULT false,
    "warranty" TEXT,
    "externalUrl" TEXT,
    "source" TEXT,
    "popularityScore" REAL DEFAULT 0,
    "durabilityRisk" REAL DEFAULT 50,
    "shippingRisk" REAL DEFAULT 50,
    "sizeMatchScore" REAL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Product" ("category", "createdAt", "currency", "depth", "durabilityRisk", "externalUrl", "flatPack", "height", "id", "images", "material", "popularityScore", "price", "rating", "reviews", "shipTo", "shippingRisk", "sizeMatchScore", "sold", "source", "style", "tags", "title", "updatedAt", "warranty", "weight", "width") SELECT "category", "createdAt", "currency", "depth", "durabilityRisk", "externalUrl", "flatPack", "height", "id", "images", "material", "popularityScore", "price", "rating", "reviews", "shipTo", "shippingRisk", "sizeMatchScore", "sold", "source", "style", "tags", "title", "updatedAt", "warranty", "weight", "width" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
