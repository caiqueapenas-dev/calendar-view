import { createClient } from './firestore';

// Função para criar um cliente baseado no ID da página do Instagram
export async function createClientFromInstagramPage(
  pageId: string, 
  pageName: string, 
  accessToken: string
): Promise<string> {
  try {
    await createClient({
      name: pageName,
      instagramPages: [pageId],
      accessToken: accessToken // Armazenar o token de acesso da página
    }, pageId);
    
    console.log(`Cliente criado com sucesso!`);
    console.log(`Nome: ${pageName}`);
    console.log(`ID da Página: ${pageId}`);
    console.log(`Token de Acesso: ${accessToken.substring(0, 20)}...`);
    
    return pageId;
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    throw error;
  }
}

// Função para gerar um ID único de cliente (para casos especiais)
export function generateClientId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Função para criar um novo cliente (método antigo - mantido para compatibilidade)
export async function createNewClient(name: string, instagramPages: string[] = []): Promise<string> {
  const clientId = generateClientId();
  
  try {
    await createClient({
      name,
      instagramPages
    });
    
    console.log(`Cliente criado com sucesso!`);
    console.log(`Nome: ${name}`);
    console.log(`ID: ${clientId}`);
    console.log(`Páginas do Instagram: ${instagramPages.join(', ')}`);
    
    return clientId;
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    throw error;
  }
}

// Exemplo de uso - criar cliente para Clínica Gama
export async function createClinicaGamaClient() {
  return createNewClient('Clínica Gama - Ribeira do Pombal', ['401347113060769']);
}