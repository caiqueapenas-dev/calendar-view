// Função para debugar o token da Clínica Gama
export async function debugClinicaGamaToken() {
  const pageId = '401347113060769';
  const newToken = 'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA';
  
  try {
    console.log('🔍 Testando token da Clínica Gama...');
    console.log('📋 Page ID:', pageId);
    console.log('🔑 Token (primeiros 20 chars):', newToken.substring(0, 20) + '...');
    
    // Testar informações básicas da página
    const pageResponse = await fetch(
      `https://graph.facebook.com/v23.0/${pageId}?fields=id,name,username&access_token=${newToken}`
    );
    
    if (pageResponse.ok) {
      const pageData = await pageResponse.json();
      console.log('✅ Página encontrada:', pageData);
    } else {
      const errorData = await pageResponse.json();
      console.error('❌ Erro na página:', errorData);
    }
    
    // Testar busca de posts
    const mediaResponse = await fetch(
      `https://graph.facebook.com/v23.0/${pageId}/media?fields=id,media_type,media_url,caption,timestamp&access_token=${newToken}`
    );
    
    if (mediaResponse.ok) {
      const mediaData = await mediaResponse.json();
      console.log('✅ Posts encontrados:', mediaData.data?.length || 0);
      return {
        success: true,
        pageInfo: pageData,
        posts: mediaData.data || []
      };
    } else {
      const errorData = await mediaResponse.json();
      console.error('❌ Erro nos posts:', errorData);
      return {
        success: false,
        error: errorData
      };
    }
    
  } catch (error) {
    console.error('❌ Erro geral:', error);
    return {
      success: false,
      error: error
    };
  }
}

// Função para atualizar o token no banco
export async function updateClinicaGamaToken() {
  try {
    const { getClient, updateClient } = await import('./firestore');
    
    const client = await getClient('401347113060769');
    if (!client) {
      console.error('❌ Cliente não encontrado');
      return false;
    }
    
    const newToken = 'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA';
    
    // Atualizar o token no banco
    await updateClient('401347113060769', {
      accessToken: newToken
    });
    
    console.log('✅ Token atualizado no banco');
    return true;
  } catch (error) {
    console.error('❌ Erro ao atualizar token:', error);
    return false;
  }
}
