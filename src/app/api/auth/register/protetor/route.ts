import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createHash } from "crypto";
import { prisma } from "@/lib/prisma";
import { isValidCpf, isValidCnpj } from "@/lib/validators";

function maskCpf(cpf: string) {
  const digits = cpf.replace(/\D/g, "");
  return `***.${digits.slice(3, 6)}.${digits.slice(6, 9)}-**`;
}

function hashCpf(cpf: string) {
  const digits = cpf.replace(/\D/g, "");
  return createHash("sha256").update(digits).digest("hex");
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { type, email, password, displayName, phone, city, state } = body;

  if (!type || !email || !password || !displayName || !phone || !city || !state) {
    return NextResponse.json(
      { error: "Campos obrigatórios ausentes." },
      { status: 400 },
    );
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return NextResponse.json(
      { error: "Email já cadastrado." },
      { status: 409 },
    );
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    if (type === "INDEPENDENT") {
      const { cpf, instagram } = body;

      if (!cpf) {
        return NextResponse.json(
          { error: "Campos obrigatórios ausentes." },
          { status: 400 },
        );
      }

      if (!isValidCpf(cpf)) {
        return NextResponse.json({ error: "CPF inválido." }, { status: 400 });
      }

      const existingCpf = await prisma.protector.findUnique({
        where: { cpfHash: hashCpf(cpf) },
      });
      if (existingCpf) {
        return NextResponse.json(
          { error: "CPF já cadastrado." },
          { status: 409 },
        );
      }

      await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: { email, password: passwordHash, role: "PROTECTOR" },
        });

        await tx.protector.create({
          data: {
            userId: user.id,
            type: "INDEPENDENT",
            displayName,
            cpfHash: hashCpf(cpf),
            cpfMasked: maskCpf(cpf),
            phone,
            city,
            state,
            instagram: instagram || null,
            status: "APPROVED",
          },
        });
      });
    } else if (type === "ONG") {
      const { cnpj, responsibleName, responsibleCpf } = body;

      if (!cnpj || !responsibleName || !responsibleCpf) {
        return NextResponse.json(
          { error: "Campos obrigatórios ausentes." },
          { status: 400 },
        );
      }

      if (!isValidCnpj(cnpj)) {
        return NextResponse.json({ error: "CNPJ inválido." }, { status: 400 });
      }

      if (!isValidCpf(responsibleCpf)) {
        return NextResponse.json(
          { error: "CPF do responsável inválido." },
          { status: 400 },
        );
      }

      const existingCnpj = await prisma.protector.findUnique({ where: { cnpj } });
      if (existingCnpj) {
        return NextResponse.json(
          { error: "CNPJ já cadastrado." },
          { status: 409 },
        );
      }

      await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: { email, password: passwordHash, role: "PROTECTOR" },
        });

        await tx.protector.create({
          data: {
            userId: user.id,
            type: "ONG",
            displayName,
            responsibleName,
            cpfHash: hashCpf(responsibleCpf),
            cpfMasked: maskCpf(responsibleCpf),
            cnpj,
            phone,
            city,
            state,
            status: "PENDING",
          },
        });
      });
    } else {
      return NextResponse.json(
        { error: "Tipo de protetor inválido." },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erro ao criar conta. Tente novamente." },
      { status: 500 },
    );
  }
}
