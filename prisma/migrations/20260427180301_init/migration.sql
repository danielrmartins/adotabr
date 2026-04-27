-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADOTANTE', 'ONG', 'ADMIN');

-- CreateEnum
CREATE TYPE "StatusOng" AS ENUM ('PENDENTE', 'APROVADA', 'REJEITADA');

-- CreateEnum
CREATE TYPE "ResultadoAdocao" AS ENUM ('APROVADA', 'REPROVADA', 'DEVOLVIDA');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Adotante" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "nomeCompleto" TEXT NOT NULL,
    "cpfHash" TEXT NOT NULL,
    "cpfMascarado" TEXT NOT NULL,
    "dataNascimento" TIMESTAMP(3) NOT NULL,
    "telefone" TEXT NOT NULL,
    "cidade" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "tipoMoradia" TEXT NOT NULL,
    "temOutrosAnimais" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Adotante_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ong" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "cnpj" TEXT NOT NULL,
    "cidade" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "status" "StatusOng" NOT NULL DEFAULT 'PENDENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Ong_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Adocao" (
    "id" TEXT NOT NULL,
    "adotanteId" TEXT NOT NULL,
    "ongId" TEXT NOT NULL,
    "nomeAnimal" TEXT NOT NULL,
    "especie" TEXT NOT NULL,
    "resultado" "ResultadoAdocao" NOT NULL,
    "observacoes" TEXT,
    "dataAdocao" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Adocao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsultaLog" (
    "id" TEXT NOT NULL,
    "adotanteId" TEXT NOT NULL,
    "ongId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConsultaLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sinalizacao" (
    "id" TEXT NOT NULL,
    "adotanteId" TEXT NOT NULL,
    "ongId" TEXT NOT NULL,
    "motivo" TEXT NOT NULL,
    "resolvida" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Sinalizacao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Adotante_userId_key" ON "Adotante"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Adotante_cpfHash_key" ON "Adotante"("cpfHash");

-- CreateIndex
CREATE UNIQUE INDEX "Ong_userId_key" ON "Ong"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Ong_cnpj_key" ON "Ong"("cnpj");

-- CreateIndex
CREATE INDEX "Adocao_adotanteId_idx" ON "Adocao"("adotanteId");

-- CreateIndex
CREATE INDEX "Adocao_ongId_idx" ON "Adocao"("ongId");

-- CreateIndex
CREATE INDEX "ConsultaLog_adotanteId_idx" ON "ConsultaLog"("adotanteId");

-- CreateIndex
CREATE INDEX "Sinalizacao_adotanteId_idx" ON "Sinalizacao"("adotanteId");

-- AddForeignKey
ALTER TABLE "Adotante" ADD CONSTRAINT "Adotante_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ong" ADD CONSTRAINT "Ong_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Adocao" ADD CONSTRAINT "Adocao_adotanteId_fkey" FOREIGN KEY ("adotanteId") REFERENCES "Adotante"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Adocao" ADD CONSTRAINT "Adocao_ongId_fkey" FOREIGN KEY ("ongId") REFERENCES "Ong"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsultaLog" ADD CONSTRAINT "ConsultaLog_adotanteId_fkey" FOREIGN KEY ("adotanteId") REFERENCES "Adotante"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsultaLog" ADD CONSTRAINT "ConsultaLog_ongId_fkey" FOREIGN KEY ("ongId") REFERENCES "Ong"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sinalizacao" ADD CONSTRAINT "Sinalizacao_adotanteId_fkey" FOREIGN KEY ("adotanteId") REFERENCES "Adotante"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sinalizacao" ADD CONSTRAINT "Sinalizacao_ongId_fkey" FOREIGN KEY ("ongId") REFERENCES "Ong"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
