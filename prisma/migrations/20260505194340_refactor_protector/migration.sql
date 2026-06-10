/*
  Warnings:

  - The values [ONG] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `ongId` on the `Adoption` table. All the data in the column will be lost.
  - You are about to drop the column `result` on the `Adoption` table. All the data in the column will be lost.
  - You are about to drop the column `ongId` on the `QueryLog` table. All the data in the column will be lost.
  - You are about to drop the column `ongId` on the `Report` table. All the data in the column will be lost.
  - You are about to drop the `Ong` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `protectorId` to the `Adoption` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rating` to the `Adoption` table without a default value. This is not possible if the table is not empty.
  - Added the required column `protectorId` to the `QueryLog` table without a default value. This is not possible if the table is not empty.
  - Added the required column `protectorId` to the `Report` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ProtectorType" AS ENUM ('INDEPENDENT', 'ONG');

-- CreateEnum
CREATE TYPE "ProtectorStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "AdoptionStatus" AS ENUM ('ACTIVE', 'RETURNED', 'DECEASED', 'TRANSFERRED');

-- CreateEnum
CREATE TYPE "AdoptionRating" AS ENUM ('POSITIVE', 'NEUTRAL', 'NEGATIVE');

-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ADOPTER', 'PROTECTOR', 'ADMIN');
ALTER TABLE "User" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Adoption" DROP CONSTRAINT "Adoption_ongId_fkey";

-- DropForeignKey
ALTER TABLE "Ong" DROP CONSTRAINT "Ong_userId_fkey";

-- DropForeignKey
ALTER TABLE "QueryLog" DROP CONSTRAINT "QueryLog_ongId_fkey";

-- DropForeignKey
ALTER TABLE "Report" DROP CONSTRAINT "Report_ongId_fkey";

-- DropIndex
DROP INDEX "Adoption_ongId_idx";

-- AlterTable
ALTER TABLE "Adoption" DROP COLUMN "ongId",
DROP COLUMN "result",
ADD COLUMN     "protectorId" TEXT NOT NULL,
ADD COLUMN     "rating" "AdoptionRating" NOT NULL,
ADD COLUMN     "returnReason" TEXT,
ADD COLUMN     "status" "AdoptionStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "QueryLog" DROP COLUMN "ongId",
ADD COLUMN     "protectorId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Report" DROP COLUMN "ongId",
ADD COLUMN     "protectorId" TEXT NOT NULL;

-- DropTable
DROP TABLE "Ong";

-- DropEnum
DROP TYPE "AdoptionResult";

-- DropEnum
DROP TYPE "OngStatus";

-- CreateTable
CREATE TABLE "Protector" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "ProtectorType" NOT NULL,
    "displayName" TEXT NOT NULL,
    "responsibleName" TEXT,
    "cpfHash" TEXT,
    "cpfMasked" TEXT,
    "cnpj" TEXT,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "instagram" TEXT,
    "status" "ProtectorStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Protector_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Protector_userId_key" ON "Protector"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Protector_cpfHash_key" ON "Protector"("cpfHash");

-- CreateIndex
CREATE UNIQUE INDEX "Protector_cnpj_key" ON "Protector"("cnpj");

-- CreateIndex
CREATE INDEX "Adoption_protectorId_idx" ON "Adoption"("protectorId");

-- AddForeignKey
ALTER TABLE "Protector" ADD CONSTRAINT "Protector_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Adoption" ADD CONSTRAINT "Adoption_protectorId_fkey" FOREIGN KEY ("protectorId") REFERENCES "Protector"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QueryLog" ADD CONSTRAINT "QueryLog_protectorId_fkey" FOREIGN KEY ("protectorId") REFERENCES "Protector"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_protectorId_fkey" FOREIGN KEY ("protectorId") REFERENCES "Protector"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
