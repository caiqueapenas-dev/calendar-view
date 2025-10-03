'use client';

import { useState } from 'react';
import { createClientFromInstagramPage } from '@/lib/client-generator';
import { fetchInstagramPages } from '@/lib/instagram';
import { importAllPages } from '@/lib/import-clinica-gama';
import { InstagramPage } from '@/types';
import { Download, Check, Copy, Upload } from 'lucide-react';

export default function ImportClientsPage() {
  const [pages, setPages] = useState<InstagramPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [importingAll, setImportingAll] = useState(false);
  const [importedClients, setImportedClients] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const handleImportPages = async () => {
    setLoading(true);
    try {
      const instagramPages = await fetchInstagramPages();
      setPages(instagramPages);
    } catch (error) {
      console.error('Erro ao buscar páginas:', error);
      alert('Erro ao buscar páginas do Instagram. Verifique o token de acesso.');
    } finally {
      setLoading(false);
    }
  };

  const handleImportClient = async (page: InstagramPage, accessToken: string) => {
    try {
      await createClientFromInstagramPage(page.id, page.name, accessToken);
      setImportedClients(prev => [...prev, page.id]);
    } catch (error) {
      console.error('Erro ao importar cliente:', error);
      alert('Erro ao importar cliente. Tente novamente.');
    }
  };

  const handleImportAllPages = async () => {
    setImportingAll(true);
    try {
      const results = await importAllPages();
      const successfulImports = results
        .filter(result => result.success)
        .map(result => result.clientId)
        .filter((id): id is string => id !== undefined);
      
      setImportedClients(prev => [...prev, ...successfulImports]);
      
      const successCount = results.filter(r => r.success).length;
      const errorCount = results.filter(r => !r.success).length;
      
      alert(`Importação concluída!\n✅ Sucessos: ${successCount}\n❌ Erros: ${errorCount}`);
    } catch (error) {
      console.error('Erro ao importar todas as páginas:', error);
      alert('Erro ao importar páginas. Tente novamente.');
    } finally {
      setImportingAll(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.error('Erro ao copiar:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Importar Clientes do Instagram</h1>
        <p className="text-gray-400">Importe suas páginas do Instagram como clientes automaticamente</p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Páginas do Instagram</h2>
        
        {pages.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 mb-6">
              Escolha uma das opções abaixo para importar clientes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleImportPages}
                disabled={loading}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{loading ? 'Buscando...' : 'Buscar via API'}</span>
              </button>
              <button
                onClick={handleImportAllPages}
                disabled={importingAll}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>{importingAll ? 'Importando...' : 'Importar Todas'}</span>
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              "Importar Todas" importa automaticamente todas as páginas da sua lista
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-gray-400">
              Encontradas {pages.length} páginas do Instagram. Clique em "Importar" para criar clientes.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pages.map((page) => (
                <div key={page.id} className="bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{page.name}</h3>
                    {importedClients.includes(page.id) ? (
                      <span className="text-green-400 text-sm flex items-center">
                        <Check className="w-4 h-4 mr-1" />
                        Importado
                      </span>
                    ) : (
                      <button
                        onClick={() => handleImportClient(page, 'ACCESS_TOKEN_AQUI')}
                        className="text-blue-400 hover:text-blue-300 text-sm"
                      >
                        Importar
                      </button>
                    )}
                  </div>
                  
                  <div className="text-xs text-gray-400 mb-2">
                    ID: {page.id}
                  </div>
                  
                  <div className="text-xs text-gray-400 mb-3">
                    @{page.username}
                  </div>

                  {importedClients.includes(page.id) && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-300">ID do Cliente:</span>
                      <code className="bg-gray-600 px-2 py-1 rounded text-green-400 font-mono text-xs">
                        {page.id}
                      </code>
                      <button
                        onClick={() => copyToClipboard(page.id)}
                        className="p-1 text-gray-400 hover:text-white transition-colors"
                        title="Copiar ID"
                      >
                        {copied === page.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Como usar</h2>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">1</span>
            <p>Clique em "Buscar Páginas" para carregar suas páginas do Instagram</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">2</span>
            <p>Clique em "Importar" para cada página que deseja adicionar como cliente</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">3</span>
            <p>O ID da página será usado como ID do cliente para login</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">4</span>
            <p>Compartilhe o ID da página com o cliente para que ele possa fazer login</p>
          </div>
        </div>
      </div>

      {importedClients.length > 0 && (
        <div className="bg-green-900/30 border border-green-500 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-green-400 mb-2">
            Clientes Importados com Sucesso!
          </h3>
          <div className="space-y-2">
            {importedClients.map((clientId) => {
              const page = pages.find(p => p.id === clientId);
              return (
                <div key={clientId} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">
                    {page?.name} - ID: {clientId}
                  </span>
                  <button
                    onClick={() => copyToClipboard(clientId)}
                    className="p-1 text-gray-400 hover:text-white transition-colors"
                    title="Copiar ID"
                  >
                    {copied === clientId ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
