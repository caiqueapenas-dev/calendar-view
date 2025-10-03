'use client';

import { useState } from 'react';
import { getClient } from '@/lib/firestore';
import { setupClinicaGama } from '@/lib/setup-clinica-gama';
import { testClinicaGamaAPI, testPageInfo } from '@/lib/test-instagram-api';

export default function TestClientsPage() {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testClinicaGama = async () => {
    setLoading(true);
    setTestResults([]);
    
    try {
      addResult('🔍 Testando busca da Clínica Gama...');
      
      let client = await getClient('401347113060769');
      
      if (!client) {
        addResult('❌ Clínica Gama não encontrada. Criando...');
        await setupClinicaGama();
        client = await getClient('401347113060769');
      }
      
      if (client) {
        addResult(`✅ Clínica Gama encontrada: ${client.name}`);
        addResult(`📋 ID: ${client.id}`);
        addResult(`📅 Criado em: ${client.createdAt.toLocaleString()}`);
      } else {
        addResult('❌ Falha ao criar/encontrar Clínica Gama');
      }
      
    } catch (error) {
      addResult(`❌ Erro: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const testInstagramAPI = async () => {
    setLoading(true);
    setTestResults([]);
    
    try {
      addResult('🧪 Testando API do Instagram para Clínica Gama...');
      
      const result = await testClinicaGamaAPI();
      
      if (result.success) {
        addResult(`✅ API funcionando! Encontrados ${result.total} posts`);
        addResult(`📊 Posts encontrados: ${result.posts.length}`);
        
        if (result.posts.length > 0) {
          addResult(`📝 Primeiro post: ${result.posts[0].caption?.substring(0, 50)}...`);
        }
      } else {
        addResult(`❌ Erro na API: ${result.error?.error?.message || 'Erro desconhecido'}`);
      }
      
    } catch (error) {
      addResult(`❌ Erro ao testar API: ${error}`);
    }
    
    setLoading(false);
  };

  const testPageInfo = async () => {
    setLoading(true);
    setTestResults([]);
    
    try {
      addResult('🔍 Testando informações da página...');
      
      const result = await testPageInfo(
        '401347113060769',
        'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA'
      );
      
      if (result.success) {
        addResult(`✅ Página encontrada: ${result.pageInfo.name}`);
        addResult(`📋 ID: ${result.pageInfo.id}`);
        addResult(`👤 Username: ${result.pageInfo.username || 'N/A'}`);
      } else {
        addResult(`❌ Erro ao buscar página: ${result.error?.error?.message || 'Erro desconhecido'}`);
      }
      
    } catch (error) {
      addResult(`❌ Erro ao testar página: ${error}`);
    }
    
    setLoading(false);
  };

  const testAllClients = async () => {
    setLoading(true);
    setTestResults([]);
    
    const clientIds = [
      '401347113060769', // Clínica Gama
      '839433682576086', // Panther Blazz
      '778543002001668', // Ice Savor
    ];
    
    for (const clientId of clientIds) {
      try {
        addResult(`🔍 Testando cliente ${clientId}...`);
        const client = await getClient(clientId);
        
        if (client) {
          addResult(`✅ ${client.name} - Encontrado`);
        } else {
          addResult(`❌ ${clientId} - Não encontrado`);
        }
      } catch (error) {
        addResult(`❌ Erro ao testar ${clientId}: ${error}`);
      }
    }
    
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Testar Clientes</h1>
        <p className="text-gray-400">Verificar se os clientes foram criados corretamente</p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Testes</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <button
            onClick={testClinicaGama}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {loading ? 'Testando...' : 'Clínica Gama'}
          </button>
          
          <button
            onClick={testInstagramAPI}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {loading ? 'Testando...' : 'API Instagram'}
          </button>
          
          <button
            onClick={testPageInfo}
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {loading ? 'Testando...' : 'Info Página'}
          </button>
          
          <button
            onClick={testAllClients}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {loading ? 'Testando...' : 'Todos Clientes'}
          </button>
        </div>

        {testResults.length > 0 && (
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Resultados:</h3>
            <div className="space-y-1 max-h-96 overflow-y-auto">
              {testResults.map((result, index) => (
                <div key={index} className="text-sm font-mono">
                  {result}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">IDs para Teste</h2>
        <div className="space-y-2 text-sm">
          <div><strong>Clínica Gama:</strong> <code className="bg-gray-700 px-2 py-1 rounded">401347113060769</code></div>
          <div><strong>Panther Blazz:</strong> <code className="bg-gray-700 px-2 py-1 rounded">839433682576086</code></div>
          <div><strong>Ice Savor:</strong> <code className="bg-gray-700 px-2 py-1 rounded">778543002001668</code></div>
        </div>
      </div>
    </div>
  );
}
