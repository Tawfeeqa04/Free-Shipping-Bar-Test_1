/*
  Warnings:

  - Added the required column `BarBgColor` to the `ShippingBarSettings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `BarSpecialTextColor` to the `ShippingBarSettings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `BarTextColor` to the `ShippingBarSettings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `selectedFont` to the `ShippingBarSettings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `selectedFontSize` to the `ShippingBarSettings` table without a default value. This is not possible if the table is not empty.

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
    "specialTextColor" TEXT NOT NULL,
    "BarBgColor" TEXT NOT NULL,
    "BarTextColor" TEXT NOT NULL,
    "BarSpecialTextColor" TEXT NOT NULL,
    "selectedFont" TEXT NOT NULL,
    "selectedFontSize" TEXT NOT NULL
);
INSERT INTO "new_ShippingBarSettings" ("TextColor", "bgColor", "goalAchievedMessage", "id", "initialMessage", "number", "progressMessage", "secondInitialMessage", "secondProgressMessage", "specialTextColor") SELECT "TextColor", "bgColor", "goalAchievedMessage", "id", "initialMessage", "number", "progressMessage", "secondInitialMessage", "secondProgressMessage", "specialTextColor" FROM "ShippingBarSettings";
DROP TABLE "ShippingBarSettings";
ALTER TABLE "new_ShippingBarSettings" RENAME TO "ShippingBarSettings";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
