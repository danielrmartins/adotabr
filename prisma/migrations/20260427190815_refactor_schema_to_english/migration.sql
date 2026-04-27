/*
  Warnings:

  - The values [ADOTANTE] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `cidade` on the `Ong` table. All the data in the column will be lost.
  - You are about to drop the column `estado` on the `Ong` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `Ong` table. All the data in the column will be lost.
  - You are about to drop the column `telefone` on the `Ong` table. All the data in the column will be lost.
  - The `status` column on the `Ong` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `Adocao` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Adotante` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ConsultaLog` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Sinalizacao` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `city` to the `Ong` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Ong` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Ong` table without a default value. This is not possible if the table is not empty.
  - Added the required column `state` to the `Ong` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "OngStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "AdoptionResult" AS ENUM ('APPROVED', 'REJECTED', 'RETURNED');

-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ADOPTER', 'ONG', 'ADMIN');
ALTER TABLE "User" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Adocao" DROP CONSTRAINT "Adocao_adotanteId_fkey";

-- DropForeignKey
ALTER TABLE "Adocao" DROP CONSTRAINT "Adocao_ongId_fkey";

-- DropForeignKey
ALTER TABLE "Adotante" DROP CONSTRAINT "Adotante_userId_fkey";

-- DropForeignKey
ALTER TABLE "ConsultaLog" DROP CONSTRAINT "ConsultaLog_adotanteId_fkey";

-- DropForeignKey
ALTER TABLE "ConsultaLog" DROP CONSTRAINT "ConsultaLog_ongId_fkey";

-- DropForeignKey
ALTER TABLE "Sinalizacao" DROP CONSTRAINT "Sinalizacao_adotanteId_fkey";

-- DropForeignKey
ALTER TABLE "Sinalizacao" DROP CONSTRAINT "Sinalizacao_ongId_fkey";

-- AlterTable
ALTER TABLE "Ong" DROP COLUMN "cidade",
DROP COLUMN "estado",
DROP COLUMN "nome",
DROP COLUMN "telefone",
ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "state" TEXT NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "OngStatus" NOT NULL DEFAULT 'PENDING';

-- DropTable
DROP TABLE "Adocao";

-- DropTable
DROP TABLE "Adotante";

-- DropTable
DROP TABLE "ConsultaLog";

-- DropTable
DROP TABLE "Sinalizacao";

-- DropEnum
DROP TYPE "ResultadoAdocao";

-- DropEnum
DROP TYPE "StatusOng";

-- CreateTable
CREATE TABLE "Adopter" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "cpfHash" TEXT NOT NULL,
    "cpfMasked" TEXT NOT NULL,
    "birthDate" TIMESTAMP(3) NOT NULL,
    "phone" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "housingType" TEXT NOT NULL,
    "hasOtherPets" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Adopter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Adoption" (
    "id" TEXT NOT NULL,
    "adopterId" TEXT NOT NULL,
    "ongId" TEXT NOT NULL,
    "animalName" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "result" "AdoptionResult" NOT NULL,
    "notes" TEXT,
    "adoptedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Adoption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "QueryLog" (
    "id" TEXT NOT NULL,
    "adopterId" TEXT NOT NULL,
    "ongId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "QueryLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL,
    "adopterId" TEXT NOT NULL,
    "ongId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "resolved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Adopter_userId_key" ON "Adopter"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Adopter_cpfHash_key" ON "Adopter"("cpfHash");

-- CreateIndex
CREATE INDEX "Adoption_adopterId_idx" ON "Adoption"("adopterId");

-- CreateIndex
CREATE INDEX "Adoption_ongId_idx" ON "Adoption"("ongId");

-- CreateIndex
CREATE INDEX "QueryLog_adopterId_idx" ON "QueryLog"("adopterId");

-- CreateIndex
CREATE INDEX "Report_adopterId_idx" ON "Report"("adopterId");

-- AddForeignKey
ALTER TABLE "Adopter" ADD CONSTRAINT "Adopter_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Adoption" ADD CONSTRAINT "Adoption_adopterId_fkey" FOREIGN KEY ("adopterId") REFERENCES "Adopter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Adoption" ADD CONSTRAINT "Adoption_ongId_fkey" FOREIGN KEY ("ongId") REFERENCES "Ong"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QueryLog" ADD CONSTRAINT "QueryLog_adopterId_fkey" FOREIGN KEY ("adopterId") REFERENCES "Adopter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QueryLog" ADD CONSTRAINT "QueryLog_ongId_fkey" FOREIGN KEY ("ongId") REFERENCES "Ong"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_adopterId_fkey" FOREIGN KEY ("adopterId") REFERENCES "Adopter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_ongId_fkey" FOREIGN KEY ("ongId") REFERENCES "Ong"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
