'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getClient } from '@/lib/firestore';
import { setupClinicaGama } from '@/lib/setup-clinica-gama';

export default function ClientLoginPage() {
  const [clientId, setClientId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let client = await getClient(clientId);
      
      // Se for a Clínica Gama e não existir, criar automaticamente
      if (!client && clientId === '401347113060769') {
        console.log('Clínica Gama não encontrada. Criando automaticamente...');
        await setupClinicaGama();
        client = await getClient(clientId);
      }
      
      if (!client) {
        setError('ID do cliente inválido. Verifique o código e tente novamente.');
        setLoading(false);
        return;
      }

      // Salvar dados do cliente no localStorage
      localStorage.setItem('clientId', clientId);
      localStorage.setItem('clientName', client.name);
      
      // Redirecionar para a página do cliente
      router.push('/client/dashboard');
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      setError('Erro ao fazer login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 rounded-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Acesso do Cliente</h1>
          <p className="text-gray-400">Digite seu ID de cliente para visualizar os posts</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              ID do Cliente
            </label>
            <input
              type="text"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite seu ID de cliente"
              required
            />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-3 rounded-lg transition-colors"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            Não tem um ID de cliente? Entre em contato com o administrador.
          </p>
        </div>
      </div>
    </div>
  );
}