"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface DatosBancarios {
  banco: string;
  tipoCuenta: string;
  numeroCuenta: string;
  rut: string;
  nombre: string;
}

interface Cobro {
  id: string;
  monto: number;
  descripcion: string;
  nombreDeudor: string;
  datosBancarios: DatosBancarios;
  creado: string;
}

export default function VerCobro() {
  const params = useParams();
  const [cobro, setCobro] = useState<Cobro | null>(null);
  const [loading, setLoading] = useState(true);
  const [pagado, setPagado] = useState(false);

  useEffect(() => {
    const existentes = JSON.parse(localStorage.getItem("cobros") || "[]");
    const encontrado = existentes.find((c: Cobro) => c.id === params.id);
    setCobro(encontrado || null);
    setLoading(false);
  }, [params.id]);

  const marcarPagado = () => {
    setPagado(true);
    // Aquí en versión real se notificaría al cobrador
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center">
        <div className="text-white text-xl">Cargando...</div>
      </div>
    );
  }

  if (!cobro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center">
        <div className="text-white text-xl">❌ Cobro no encontrado</div>
      </div>
    );
  }

  if (pagado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            ¡Pagado!
          </h1>
          <p className="text-gray-600">
            Le avisamos a {cobro.datosBancarios.nombre} que realizaste la transferencia.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-700 py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">💸</h1>
          <h2 className="text-2xl font-bold text-white">Tienes un cobro pendiente</h2>
        </div>

        {/* Info del cobro */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
          <div className="text-center mb-6">
            <p className="text-gray-500 text-sm">Monto a pagar</p>
            <p className="text-5xl font-bold text-violet-600">
              ${cobro.monto.toLocaleString("es-CL")}
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-500">Deudor:</span>
              <span className="font-medium text-gray-800">{cobro.nombreDeudor}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Descripción:</span>
              <span className="font-medium text-gray-800">{cobro.descripcion}</span>
            </div>
          </div>

          <hr className="my-4" />

          {/* Datos bancarios */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              🏦 Datos para transferir
            </h3>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Beneficiario:</span>
                <span className="font-medium text-gray-800">{cobro.datosBancarios.nombre}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Banco:</span>
                <span className="font-medium text-gray-800">{cobro.datosBancarios.banco}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tipo:</span>
                <span className="font-medium text-gray-800">{cobro.datosBancarios.tipoCuenta}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Cuenta:</span>
                <span className="font-medium text-gray-800 font-mono">{cobro.datosBancarios.numeroCuenta}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">RUT:</span>
                <span className="font-medium text-gray-800 font-mono">{cobro.datosBancarios.rut}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Botón pagado */}
        <button
          onClick={marcarPagado}
          className="w-full bg-green-500 text-white font-bold py-4 px-6 rounded-xl hover:bg-green-600 transition-all transform hover:scale-[1.02]"
        >
          ✅ Ya transferí
        </button>

        <p className="text-center text-violet-200 mt-4 text-sm">
          🔒 Este link es único y seguro
        </p>
      </div>
    </div>
  );
}