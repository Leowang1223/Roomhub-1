-- CreateTable
CREATE TABLE "Product" (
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
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Scene" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "inputImage" TEXT NOT NULL,
    "roomWidth" REAL,
    "roomHeight" REAL,
    "roomDepth" REAL,
    "selectedStyle" TEXT NOT NULL,
    "selectedBudgetMin" REAL NOT NULL,
    "selectedBudgetMax" REAL NOT NULL,
    "colorPreferences" TEXT,
    "materialPrefs" TEXT,
    "generatedImages" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Scene_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DetectedItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sceneId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "bbox" TEXT NOT NULL,
    "confidence" REAL NOT NULL DEFAULT 0,
    "selectedVariant" TEXT,
    "budgetAltId" TEXT,
    "premiumAltId" TEXT,
    "scoreSnapshot" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DetectedItem_sceneId_fkey" FOREIGN KEY ("sceneId") REFERENCES "Scene" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DetectedItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CrawlerJob" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "source" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "startedAt" DATETIME,
    "completedAt" DATETIME,
    "productsFound" INTEGER DEFAULT 0,
    "errorMessage" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
