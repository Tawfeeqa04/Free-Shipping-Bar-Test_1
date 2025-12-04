/*
  Warnings:

  - Made the column `progressMessage` on table `ShippingBarSettings` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ShippingBarSettings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titleText" TEXT,
    "initialMessage" TEXT NOT NULL,
    "secondInitialMessage" TEXT,
    "progressMessage" TEXT NOT NULL,
    "secondProgressMessage" TEXT,
    "goalAchievedMessage" TEXT,
    "number" INTEGER NOT NULL,
    "bgColor" TEXT,
    "TextColor" TEXT,
    "specialTextColor" TEXT,
    "BarBgColor" TEXT NOT NULL,
    "BarTextColor" TEXT NOT NULL,
    "BarSpecialTextColor" TEXT NOT NULL,
    "selectedFont" TEXT NOT NULL,
    "selectedFontSize" TEXT NOT NULL
);
INSERT INTO "new_ShippingBarSettings" ("BarBgColor", "BarSpecialTextColor", "BarTextColor", "TextColor", "bgColor", "goalAchievedMessage", "id", "initialMessage", "number", "progressMessage", "secondInitialMessage", "secondProgressMessage", "selectedFont", "selectedFontSize", "specialTextColor") SELECT "BarBgColor", "BarSpecialTextColor", "BarTextColor", "TextColor", "bgColor", "goalAchievedMessage", "id", "initialMessage", "number", "progressMessage", "secondInitialMessage", "secondProgressMessage", "selectedFont", "selectedFontSize", "specialTextColor" FROM "ShippingBarSettings";
DROP TABLE "ShippingBarSettings";
ALTER TABLE "new_ShippingBarSettings" RENAME TO "ShippingBarSettings";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
