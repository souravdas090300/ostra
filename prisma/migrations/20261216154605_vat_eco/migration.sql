-- CreateEnum
CREATE TYPE "VatMode" AS ENUM ('NONE', 'INCLUDED', 'ADDED');

-- CreateEnum
CREATE TYPE "AccommodationType" AS ENUM ('SHORT_LET', 'COLLECTIVE');

-- AlterTable
ALTER TABLE "Apartment" ADD COLUMN     "accommodationType" "AccommodationType" NOT NULL DEFAULT 'SHORT_LET';

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "adults" INTEGER,
ADD COLUMN     "priceSnapshot" JSONB;

-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "adults" INTEGER;

-- AlterTable
ALTER TABLE "Owner" ADD COLUMN     "ecoContributionOn" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "taxConfirmedAt" TIMESTAMP(3),
ADD COLUMN     "vatMode" "VatMode" NOT NULL DEFAULT 'NONE',
ADD COLUMN     "vatOnCleaningFee" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "vatRateBps" INTEGER NOT NULL DEFAULT 700;

-- CreateTable
CREATE TABLE "EcoRate" (
    "id" TEXT NOT NULL,
    "type" "AccommodationType" NOT NULL,
    "effectiveFrom" DATE NOT NULL,
    "perAdultNightCents" INTEGER NOT NULL,
    "capPerAdultCents" INTEGER NOT NULL,
    "confirmed" BOOLEAN NOT NULL DEFAULT true,
    "note" TEXT,

    CONSTRAINT "EcoRate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EcoRate_type_effectiveFrom_key" ON "EcoRate"("type", "effectiveFrom");

-- Reference data: eco-contribution rates (effective-dated).
-- confirmed=false rows are announced but not yet in law.
INSERT INTO "EcoRate" ("id", "type", "effectiveFrom", "perAdultNightCents", "capPerAdultCents", "confirmed", "note") VALUES
  ('eco-seed-sl-2000', 'SHORT_LET', '2000-01-01', 150, 2250, true, 'Current rate: EUR 1.50/adult/night, cap EUR 22.50'),
  ('eco-seed-sl-2027', 'SHORT_LET', '2027-01-01', 1000, 8000, false, 'Budget 2027 announced: EUR 10/adult/night, cap EUR 80 (short-let)'),
  ('eco-seed-co-2000', 'COLLECTIVE', '2000-01-01', 150, 2250, true, 'Current rate: EUR 1.50/adult/night, cap EUR 22.50'),
  ('eco-seed-co-2027', 'COLLECTIVE', '2027-01-01', 800, 6400, false, 'Budget 2027 announced: EUR 8/adult/night, cap EUR 64 (collective)');
