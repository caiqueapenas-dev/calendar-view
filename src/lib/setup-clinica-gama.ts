import { createClientFromInstagramPage } from './client-generator';

// Função para criar a Clínica Gama se não existir
export async function setupClinicaGama() {
  const CLINICA_GAMA_DATA = {
    pageId: '401347113060769',
    pageName: 'Clínica Gama - Ribeira do Pombal',
    accessToken: 'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA'
  };

  try {
    console.log('🏥 Criando cliente Clínica Gama...');
    const clientId = await createClientFromInstagramPage(
      CLINICA_GAMA_DATA.pageId,
      CLINICA_GAMA_DATA.pageName,
      CLINICA_GAMA_DATA.accessToken
    );
    
    console.log('✅ Clínica Gama criada com sucesso!');
    console.log(`📋 ID do Cliente: ${clientId}`);
    console.log(`🏥 Nome: ${CLINICA_GAMA_DATA.pageName}`);
    
    return clientId;
  } catch (error) {
    console.error('❌ Erro ao criar Clínica Gama:', error);
    throw error;
  }
}

// Função para testar se o cliente existe
export async function testClinicaGamaLogin() {
  try {
    const { getClient } = await import('./firestore');
    const client = await getClient('401347113060769');
    
    if (client) {
      console.log('✅ Clínica Gama encontrada:', client);
      return true;
    } else {
      console.log('❌ Clínica Gama não encontrada. Criando...');
      await setupClinicaGama();
      return true;
    }
  } catch (error) {
    console.error('❌ Erro ao testar login da Clínica Gama:', error);
    return false;
  }
}
