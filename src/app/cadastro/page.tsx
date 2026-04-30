"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isValidCpf, isValidCnpj, isValidBirthDate } from "@/lib/validators";

type AccountType = "ADOPTER" | "ONG" | null;

const HOUSING_OPTIONS = [
  { value: "house", label: "Casa própria" },
  { value: "rented_house", label: "Casa alugada" },
  { value: "apartment", label: "Apartamento próprio" },
  { value: "rented_apartment", label: "Apartamento alugado" },
];

const BR_STATES = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [type, setType] = useState<AccountType>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Adopter fields
  const [fullName, setFullName] = useState("");
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [housingType, setHousingType] = useState("");
  const [hasOtherPets, setHasOtherPets] = useState<boolean | null>(null);

  // ONG fields
  const [ongName, setOngName] = useState("");
  const [cnpj, setCnpj] = useState("");

  function formatCpf(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  function formatCnpj(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 14);
    return digits
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1/$2")
      .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
  }

  function formatBirthDate(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    return digits
      .replace(/(\d{2})(\d)/, "$1/$2")
      .replace(/(\d{2})(\d)/, "$1/$2");
  }

  function parseBirthDate(value: string): string {
    const [day, month, year] = value.split("/");
    if (!day || !month || !year || year.length < 4) return "";
    return `${year}-${month}-${day}`;
  }

  function formatPhone(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10) {
      return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    }
    return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
  }

  function selectType(selected: AccountType) {
    setType(selected);
    setStep(2);
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    if (type === "ADOPTER" && !isValidCpf(cpf)) {
      setError("CPF inválido.");
      return;
    }

    if (type === "ADOPTER" && !isValidBirthDate(birthDate)) {
      setError("Data de nascimento inválida.");
      return;
    }

    if (type === "ONG" && !isValidCnpj(cnpj)) {
      setError("CNPJ inválido.");
      return;
    }

    setLoading(true);

    const payload =
      type === "ADOPTER"
        ? {
            type,
            email,
            password,
            fullName,
            cpf,
            birthDate: parseBirthDate(birthDate),
            phone,
            city,
            state,
            housingType,
            hasOtherPets,
          }
        : { type, email, password, name: ongName, cnpj, phone, city, state };

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Erro ao criar conta.");
      return;
    }

    router.push("/login?registered=true");
  }

  const inputClass =
    "w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition placeholder:text-gray-400";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <span className="text-3xl">🐾</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">AdotaBR</h1>
          <p className="text-gray-500 text-sm mt-1">Crie sua conta</p>
        </div>

        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Qual é o seu perfil?
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Escolha o tipo de conta que deseja criar.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => selectType("ADOPTER")}
                className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition cursor-pointer"
              >
                <span className="text-4xl">🏠</span>
                <div className="text-center">
                  <p className="font-semibold text-gray-800">Adotante</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Quero adotar um animal
                  </p>
                </div>
              </button>

              <button
                onClick={() => selectType("ONG")}
                className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition cursor-pointer"
              >
                <span className="text-4xl">🏢</span>
                <div className="text-center">
                  <p className="font-semibold text-gray-800">ONG</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Represento uma organização
                  </p>
                </div>
              </button>
            </div>

            <p className="text-center text-sm text-gray-500 mt-6">
              Já tem conta?{" "}
              <Link
                href="/login"
                className="text-green-600 font-medium hover:underline"
              >
                Entrar
              </Link>
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <button
              onClick={() => {
                setStep(1);
                setError("");
              }}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition cursor-pointer"
            >
              ← Voltar
            </button>

            <h2 className="text-lg font-semibold text-gray-800 mb-6">
              {type === "ADOPTER" ? "Cadastro de Adotante" : "Cadastro de ONG"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {type === "ADOPTER" && (
                <>
                  <div>
                    <label className={labelClass}>Nome completo</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      placeholder="Seu nome completo"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>CPF</label>
                      <input
                        type="text"
                        value={cpf}
                        onChange={(e) => setCpf(formatCpf(e.target.value))}
                        required
                        placeholder="000.000.000-00"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Data de nascimento</label>
                      <input
                        type="text"
                        value={birthDate}
                        onChange={(e) =>
                          setBirthDate(formatBirthDate(e.target.value))
                        }
                        required
                        placeholder="DD/MM/AAAA"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Telefone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      required
                      placeholder="(11) 99999-9999"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Cidade</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        placeholder="Sua cidade"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Estado</label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        required
                        className={inputClass}
                      >
                        <option value="">UF</option>
                        {BR_STATES.map((uf) => (
                          <option key={uf} value={uf}>
                            {uf}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Tipo de moradia</label>
                    <select
                      value={housingType}
                      onChange={(e) => setHousingType(e.target.value)}
                      required
                      className={inputClass}
                    >
                      <option value="">Selecione</option>
                      {HOUSING_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Possui outros pets?</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="hasOtherPets"
                          value="true"
                          checked={hasOtherPets === true}
                          onChange={() => setHasOtherPets(true)}
                          required
                          className="accent-green-600"
                        />
                        <span className="text-sm text-gray-700">Sim</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="hasOtherPets"
                          value="false"
                          checked={hasOtherPets === false}
                          onChange={() => setHasOtherPets(false)}
                          className="accent-green-600"
                        />
                        <span className="text-sm text-gray-700">Não</span>
                      </label>
                    </div>
                  </div>
                </>
              )}

              {type === "ONG" && (
                <>
                  <div>
                    <label className={labelClass}>Nome da organização</label>
                    <input
                      type="text"
                      value={ongName}
                      onChange={(e) => setOngName(e.target.value)}
                      required
                      placeholder="Nome da ONG"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>CNPJ</label>
                    <input
                      type="text"
                      value={cnpj}
                      onChange={(e) => setCnpj(formatCnpj(e.target.value))}
                      required
                      placeholder="00.000.000/0000-00"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Telefone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      required
                      placeholder="(11) 99999-9999"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Cidade</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        placeholder="Cidade"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Estado</label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        required
                        className={inputClass}
                      >
                        <option value="">UF</option>
                        {BR_STATES.map((uf) => (
                          <option key={uf} value={uf}>
                            {uf}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="seu@email.com"
                  autoComplete="username"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="password" className={labelClass}>Senha</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Mínimo 8 caracteres"
                  minLength={8}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className={labelClass}>Confirmar senha</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Repita a senha"
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer mt-2"
              >
                {loading ? "Criando conta..." : "Criar conta"}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Já tem conta?{" "}
              <Link
                href="/login"
                className="text-green-600 font-medium hover:underline"
              >
                Entrar
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
