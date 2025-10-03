// Função para testar a API do Instagram
export async function testInstagramAPI(pageId: string, accessToken: string) {
  try {
    console.log(`🧪 Testando API do Instagram para página ${pageId}...`);
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${pageId}/media?fields=id,media_type,media_url,thumbnail_url,caption,permalink,timestamp&access_token=${accessToken}`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Erro na API do Instagram:', errorData);
      return {
        success: false,
        error: errorData,
        posts: []
      };
    }

    const data = await response.json();
    console.log(`✅ API funcionando! Encontrados ${data.data?.length || 0} posts`);
    
    return {
      success: true,
      posts: data.data || [],
      total: data.data?.length || 0
    };
  } catch (error) {
    console.error('❌ Erro ao testar API:', error);
    return {
      success: false,
      error: error,
      posts: []
    };
  }
}

// Função para testar especificamente a Clínica Gama
export async function testClinicaGamaAPI() {
  const pageId = '401347113060769';
  const accessToken = 'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA';
  
  return await testInstagramAPI(pageId, accessToken);
}

// Função para testar informações da página
export async function testPageInfo(pageId: string, accessToken: string) {
  try {
    console.log(`🔍 Testando informações da página ${pageId}...`);
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${pageId}?fields=id,name,username,biography,profile_picture_url&access_token=${accessToken}`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Erro ao buscar informações da página:', errorData);
      return {
        success: false,
        error: errorData
      };
    }

    const data = await response.json();
    console.log(`✅ Informações da página:`, data);
    
    return {
      success: true,
      pageInfo: data
    };
  } catch (error) {
    console.error('❌ Erro ao testar informações da página:', error);
    return {
      success: false,
      error: error
    };
  }
}
