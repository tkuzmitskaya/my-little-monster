-- CreateTable
CREATE TABLE "Comic" (
    "id" TEXT NOT NULL,
    "localUserId" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "childAge" TEXT NOT NULL,
    "linesCount" INTEGER NOT NULL,
    "tenses" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "promptHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Comic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ComicPanel" (
    "id" TEXT NOT NULL,
    "comicId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "speaker" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "imagePrompt" TEXT NOT NULL,
    "imageUrl" TEXT,

    CONSTRAINT "ComicPanel_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Comic_promptHash_key" ON "Comic"("promptHash");

-- CreateIndex
CREATE INDEX "Comic_localUserId_idx" ON "Comic"("localUserId");

-- CreateIndex
CREATE INDEX "ComicPanel_comicId_idx" ON "ComicPanel"("comicId");

-- AddForeignKey
ALTER TABLE "ComicPanel" ADD CONSTRAINT "ComicPanel_comicId_fkey" FOREIGN KEY ("comicId") REFERENCES "Comic"("id") ON DELETE CASCADE ON UPDATE CASCADE;
