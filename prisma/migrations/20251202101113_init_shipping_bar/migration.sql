-- CreateTable
CREATE TABLE "ShippingBarSettings" (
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
    "selectedFont" TEXT NOT NULL,
    "selectedFontSize" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL
);
