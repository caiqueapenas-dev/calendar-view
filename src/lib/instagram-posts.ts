import { Client } from '@/types';

// Função para buscar posts publicados do Instagram
export async function fetchPublishedPosts(client: Client) {
  if (!client.accessToken) {
    console.error('Token de acesso não encontrado para o cliente:', client.name);
    return [];
  }

  try {
    console.log(`🔍 Buscando posts publicados para ${client.name}...`);
    
    // Buscar posts publicados usando a Instagram Graph API
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${client.instagramPages[0]}/media?fields=id,media_type,media_url,thumbnail_url,caption,permalink,timestamp&access_token=${client.accessToken}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Erro ao buscar posts do Instagram:', errorData);
      return [];
    }

    const data = await response.json();
    console.log(`✅ Encontrados ${data.data?.length || 0} posts publicados`);

    // Transformar posts do Instagram para o formato do sistema
    const publishedPosts = data.data?.map((post: any) => ({
      id: `instagram_${post.id}`,
      pageId: client.instagramPages[0],
      pageName: client.name,
      mediaUrl: post.media_url || post.thumbnail_url,
      caption: post.caption || '',
      scheduledAt: new Date(post.timestamp),
      createdAt: new Date(post.timestamp),
      status: 'published',
      clientId: client.id,
      permalink: post.permalink,
      mediaType: post.media_type
    })) || [];

    return publishedPosts;
  } catch (error) {
    console.error('Erro ao buscar posts publicados:', error);
    return [];
  }
}

// Função para buscar posts de uma página específica
export async function fetchPagePublishedPosts(pageId: string, accessToken: string) {
  try {
    console.log(`🔍 Buscando posts da página ${pageId}...`);
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${pageId}/media?fields=id,media_type,media_url,thumbnail_url,caption,permalink,timestamp&access_token=${accessToken}`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Erro ao buscar posts da página:', errorData);
      return [];
    }

    const data = await response.json();
    console.log(`✅ Encontrados ${data.data?.length || 0} posts da página`);

    return data.data?.map((post: any) => ({
      id: `instagram_${post.id}`,
      pageId: pageId,
      mediaUrl: post.media_url || post.thumbnail_url,
      caption: post.caption || '',
      scheduledAt: new Date(post.timestamp),
      createdAt: new Date(post.timestamp),
      status: 'published',
      permalink: post.permalink,
      mediaType: post.media_type
    })) || [];
  } catch (error) {
    console.error('Erro ao buscar posts da página:', error);
    return [];
  }
}
