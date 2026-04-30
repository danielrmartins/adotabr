import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) redirect("/login");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="w-full px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="text-xl">🐾</span>
          <span className="font-bold text-gray-900">AdotaBR</span>
        </div>
        <span className="text-sm text-gray-500">{session.user?.email}</span>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
        <span className="text-4xl">👋</span>
        <h1 className="text-2xl font-bold text-gray-900">
          Bem-vindo ao dashboard
        </h1>
        <p className="text-gray-500 text-sm">
          Perfil: <span className="font-medium text-gray-700">{session.user?.role}</span>
        </p>
      </main>
    </div>
  );
}
