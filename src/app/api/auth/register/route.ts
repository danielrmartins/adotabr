import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createHash } from "crypto";
import { prisma } from "@/lib/prisma";
import { isValidCpf, isValidBirthDate } from "@/lib/validators";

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
  const {
    email,
    password,
    fullName,
    cpf,
    birthDate,
    phone,
    city,
    state,
    housingType,
    hasOtherPets,
  } = body;

  if (
    !email ||
    !password ||
    !fullName ||
    !cpf ||
    !birthDate ||
    !phone ||
    !city ||
    !state ||
    !housingType ||
    hasOtherPets === undefined
  ) {
    return NextResponse.json(
      { error: "Campos obrigatórios ausentes." },
      { status: 400 },
    );
  }

  if (!isValidCpf(cpf)) {
    return NextResponse.json({ error: "CPF inválido." }, { status: 400 });
  }

  if (!isValidBirthDate(birthDate)) {
    return NextResponse.json(
      { error: "Data de nascimento inválida." },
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

  const existingCpf = await prisma.adopter.findUnique({
    where: { cpfHash: hashCpf(cpf) },
  });
  if (existingCpf) {
    return NextResponse.json(
      { error: "CPF já cadastrado." },
      { status: 409 },
    );
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { email, password: passwordHash, role: "ADOPTER" },
      });

      await tx.adopter.create({
        data: {
          userId: user.id,
          fullName,
          cpfHash: hashCpf(cpf),
          cpfMasked: maskCpf(cpf),
          birthDate: new Date(birthDate),
          phone,
          city,
          state,
          housingType,
          hasOtherPets: Boolean(hasOtherPets),
        },
      });
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erro ao criar conta. Tente novamente." },
      { status: 500 },
    );
  }
}
