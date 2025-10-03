import Link from 'next/link';
import { Calendar, Users, Settings, Eye } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">📅 Instagram Calendar</h1>
          <p className="text-xl text-gray-400 mb-8">
            Dashboard completo para agendamento e visualização de posts do Instagram
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Admin Card */}
          <div className="bg-gray-800 rounded-lg p-8 hover:bg-gray-700 transition-colors">
            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Área Administrativa</h2>
              <p className="text-gray-400 mb-6">
                Gerencie posts, agende conteúdo e visualize o calendário completo
              </p>
              <Link
                href="/admin"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                Acessar Admin
              </Link>
            </div>
          </div>

          {/* Client Card */}
          <div className="bg-gray-800 rounded-lg p-8 hover:bg-gray-700 transition-colors">
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Área do Cliente</h2>
              <p className="text-gray-400 mb-6">
                Visualize seus posts agendados e publicados com interface amigável
              </p>
              <Link
                href="/client"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                Acessar Cliente
              </Link>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Funcionalidades</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Calendar className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Calendário Visual</h3>
              <p className="text-gray-400">
                Visualize posts em formato de calendário mensal ou grade
              </p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Múltiplos Clientes</h3>
              <p className="text-gray-400">
                Sistema de login por ID para cada cliente
              </p>
            </div>
            <div className="text-center">
              <Settings className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Integração Instagram</h3>
              <p className="text-gray-400">
                Conectado com a API do Instagram para gerenciamento
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}