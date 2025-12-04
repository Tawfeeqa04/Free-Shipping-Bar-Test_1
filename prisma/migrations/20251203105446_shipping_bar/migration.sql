/*
  Warnings:

  - You are about to drop the column `selectedFont` on the `ShippingBarSettings` table. All the data in the column will be lost.
  - You are about to drop the column `selectedFontSize` on the `ShippingBarSettings` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `ShippingBarSettings` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ShippingBarSettings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "initialMessage" TEXT NOT NULL,
    "secondInitialMessage" TEXT,
    "progressMessage" TEXT,
    "secondProgressMessage" TEXT,
    "goalAchievedMessage" TEXT,
    "number" INTEGER NOT NULL,
    "bgColor" TEXT NOT NULL,
    "TextColor" TEXT NOT NULL,
    "specialTextColor" TEXT NOT NULL
);
INSERT INTO "new_ShippingBarSettings" ("TextColor", "bgColor", "goalAchievedMessage", "id", "initialMessage", "number", "progressMessage", "secondInitialMessage", "secondProgressMessage", "specialTextColor") SELECT "TextColor", "bgColor", "goalAchievedMessage", "id", "initialMessage", "number", "progressMessage", "secondInitialMessage", "secondProgressMessage", "specialTextColor" FROM "ShippingBarSettings";
DROP TABLE "ShippingBarSettings";
ALTER TABLE "new_ShippingBarSettings" RENAME TO "ShippingBarSettings";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
