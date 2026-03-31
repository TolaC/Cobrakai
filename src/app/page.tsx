import { Metadata } from "next";
import CobrarForm from "./components/CobrarForm";

export const metadata: Metadata = {
  title: "Cobrái - Cobrá a tus amigos fácil",
  description: "Genera un link de cobro y envíaselo a tus amigos por WhatsApp",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-700">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
            🏌️ Cobrái
          </h1>
          <p className="text-violet-100 text-xl opacity-90">
            Cobrá a tus amigos sin complicateduras
          </p>
        </div>
        <CobrarForm />
      </div>
    </main>
  );
}