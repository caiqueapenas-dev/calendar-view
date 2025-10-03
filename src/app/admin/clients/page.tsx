'use client';

import { useState } from 'react';
import { createNewClient } from '@/lib/client-generator';
import { Plus, Copy, Check } from 'lucide-react';

export default function ClientsPage() {
  const [clientName, setClientName] = useState('');
  const [loading, setLoading] = useState(false);
  const [newClientId, setNewClientId] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;

    setLoading(true);
    try {
      const clientId = await createNewClient(clientName.trim());
      setNewClientId(clientId);
      setClientName('');
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      alert('Erro ao criar cliente. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(newClientId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Erro ao copiar:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Gerenciar Clientes</h1>
        <p className="text-gray-400">Crie IDs de acesso para seus clientes</p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Criar Novo Cliente</h2>
        
        <form onSubmit={handleCreateClient} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Nome do Cliente
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Clínica Gama - Ribeira do Pombal"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !clientName.trim()}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{loading ? 'Criando...' : 'Criar Cliente'}</span>
          </button>
        </form>

        {newClientId && (
          <div className="mt-6 p-4 bg-green-900/30 border border-green-500 rounded-lg">
            <h3 className="text-lg font-semibold text-green-400 mb-2">
              Cliente criado com sucesso!
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-300">ID do Cliente:</span>
              <code className="bg-gray-700 px-3 py-1 rounded text-green-400 font-mono">
                {newClientId}
              </code>
              <button
                onClick={copyToClipboard}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Copiar ID"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              Compartilhe este ID com o cliente para que ele possa acessar o dashboard.
            </p>
          </div>
        )}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Como usar</h2>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">1</span>
            <p>Crie um cliente com o nome desejado</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">2</span>
            <p>Copie o ID gerado e compartilhe com o cliente</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">3</span>
            <p>O cliente usa o ID para fazer login em /client</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">4</span>
            <p>Agende posts na área admin e eles aparecerão no dashboard do cliente</p>
          </div>
        </div>
      </div>
    </div>
  );
}