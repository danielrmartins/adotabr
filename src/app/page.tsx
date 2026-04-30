import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="w-full px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <span className="text-lg font-bold text-gray-900">AdotaBR</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="text-sm font-semibold bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
          >
            Cadastrar
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <span className="text-6xl mb-6">🐾</span>
        <h1 className="text-4xl font-bold text-gray-900 max-w-xl leading-tight">
          Adoções mais responsáveis para o Brasil
        </h1>
        <p className="text-gray-500 text-lg mt-4 max-w-lg">
          O AdotaBR conecta ONGs e adotantes em um cadastro nacional, permitindo verificar o histórico de adoções antes de cada processo.
        </p>

        <div className="flex gap-4 mt-10">
          <Link
            href="/cadastro"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg text-sm transition"
          >
            Criar conta
          </Link>
          <Link
            href="/login"
            className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded-lg text-sm transition"
          >
            Já tenho conta
          </Link>
        </div>
      </main>

      <section className="w-full max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 text-left">
          <span className="text-3xl">🏠</span>
          <h2 className="text-base font-semibold text-gray-900 mt-4">Para adotantes</h2>
          <p className="text-sm text-gray-500 mt-2">
            Cadastre seu perfil e histórico de adoções para facilitar futuras aprovações.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6 text-left">
          <span className="text-3xl">🏢</span>
          <h2 className="text-base font-semibold text-gray-900 mt-4">Para ONGs</h2>
          <p className="text-sm text-gray-500 mt-2">
            Consulte o histórico de qualquer adotante antes de aprovar uma adoção.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6 text-left">
          <span className="text-3xl">🔒</span>
          <h2 className="text-base font-semibold text-gray-900 mt-4">Seguro e confiável</h2>
          <p className="text-sm text-gray-500 mt-2">
            CPF hasheado e dados protegidos. Apenas ONGs aprovadas têm acesso às consultas.
          </p>
        </div>
      </section>

      <footer className="text-center text-xs text-gray-400 py-6">
        © {new Date().getFullYear()} AdotaBR
      </footer>
    </div>
  );
}
