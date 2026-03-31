"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface DatosBancarios {
  banco: string;
  tipoCuenta: string;
  numeroCuenta: string;
  rut: string;
  nombre: string;
}

export default function CobrarForm() {
  const router = useRouter();
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [nombreDeudor, setNombreDeudor] = useState("");
  const [datosBancarios, setDatosBancarios] = useState<DatosBancarios>({
    banco: "",
    tipoCuenta: "",
    numeroCuenta: "",
    rut: "",
    nombre: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Generar UUID simple
    const uuid = crypto.randomUUID();
    
    // Guardar en localStorage (MVP sin backend)
    const cobro = {
      id: uuid,
      monto: parseInt(monto),
      descripcion,
      nombreDeudor,
      datosBancarios,
      creado: new Date().toISOString(),
    };

    // Obtener cobros existentes
    const existentes = JSON.parse(localStorage.getItem("cobros") || "[]");
    existentes.push(cobro);
    localStorage.setItem("cobros", JSON.stringify(existentes));

    // Generar link
    const link = `${window.location.origin}/cobro/${uuid}`;
    
    // Copiar al portapapeles
    await navigator.clipboard.writeText(link);
    
    setLoading(false);
    alert(`✅ Link generado y copiado al portapapeles!\n\n${link}\n\nMándaselo por WhatsApp a ${nombreDeudor}`);
    
    // Limpiar form
    setMonto("");
    setDescripcion("");
    setNombreDeudor("");
    setDatosBancarios({
      banco: "",
      tipoCuenta: "",
      numeroCuenta: "",
      rut: "",
      nombre: "",
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          📝 Crear nuevo cobro
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Datos del cobro */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                💰 Monto ($)
              </label>
              <input
                type="number"
                required
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="5000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                👤 Nombre del deudor
              </label>
              <input
                type="text"
                required
                value={nombreDeudor}
                onChange={(e) => setNombreDeudor(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="Juan"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📋 Descripción
            </label>
            <input
              type="text"
              required
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              placeholder="Me debes por el asado del sábado"
            />
          </div>

          <hr className="my-6" />
          
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            🏦 Tus datos bancarios
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tu nombre
              </label>
              <input
                type="text"
                required
                value={datosBancarios.nombre}
                onChange={(e) =>
                  setDatosBancarios({ ...datosBancarios, nombre: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="Pedro"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Banco
              </label>
              <input
                type="text"
                required
                value={datosBancarios.banco}
                onChange={(e) =>
                  setDatosBancarios({ ...datosBancarios, banco: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="Banco de Chile"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de cuenta
              </label>
              <select
                required
                value={datosBancarios.tipoCuenta}
                onChange={(e) =>
                  setDatosBancarios({ ...datosBancarios, tipoCuenta: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              >
                <option value="">Seleccionar...</option>
                <option value="Cuenta Corriente">Cuenta Corriente</option>
                <option value="Cuenta Vista">Cuenta Vista</option>
                <option value="Cuenta de Ahorro">Cuenta de Ahorro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de cuenta
              </label>
              <input
                type="text"
                required
                value={datosBancarios.numeroCuenta}
                onChange={(e) =>
                  setDatosBancarios({ ...datosBancarios, numeroCuenta: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="12345678"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              RUT
            </label>
            <input
              type="text"
              required
              value={datosBancarios.rut}
              onChange={(e) =>
                setDatosBancarios({ ...datosBancarios, rut: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              placeholder="12345678-9"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold py-4 px-6 rounded-lg hover:from-violet-700 hover:to-indigo-700 transition-all transform hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? "Generando..." : "🚀 Generar link de cobro"}
          </button>
        </form>
      </div>

      <p className="text-center text-violet-200 mt-6 text-sm">
        💡 Los datos se guardan en tu navegador (MVP sin backend)
      </p>
    </div>
  );
}