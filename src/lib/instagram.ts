import { InstagramPage } from '@/types';

const ACCESS_TOKEN = 'EAASCiZBZBPmPgBPpsFi6VCTVJ5gNbVKHmMbHeCAlxHNNpNMOWErd8kHDJx6IfsEBucbhYrLU0ElwqfxpRZAZAmPJmNvgvDkpzOiA0tMBSACKtKPANijDRIttvHsBCj3G9xtSh9010p9GC6t862hNEXCdOZCliXGe2AvgfZBNzCzBG3pue8BoKZCXdonzF28xqB3RCWZCjXuU83WmRrYt15Ode8o9MLl64zjVa5KygKpi7qYzyDaiDAZDZD';
const API_VERSION = 'v23.0';

export async function fetchInstagramPages(): Promise<InstagramPage[]> {
  try {
    const response = await fetch(
      `https://graph.facebook.com/${API_VERSION}/me/accounts?access_token=${ACCESS_TOKEN}&fields=id,name,instagram_business_account{username}`
    );
    
    if (!response.ok) {
      throw new Error('Erro ao buscar páginas do Instagram');
    }
    
    const data = await response.json();
    
    // Filtrar apenas páginas que têm conta do Instagram vinculada
    const instagramPages: InstagramPage[] = data.data
      .filter((page: any) => page.instagram_business_account)
      .map((page: any) => ({
        id: page.instagram_business_account.id,
        name: page.name,
        username: page.instagram_business_account.username
      }));
    
    return instagramPages;
  } catch (error) {
    console.error('Erro ao buscar páginas do Instagram:', error);
    throw error;
  }
}

export async function fetchScheduledPosts(pageId: string): Promise<any[]> {
  try {
    const response = await fetch(
      `https://graph.facebook.com/${API_VERSION}/${pageId}/media?access_token=${ACCESS_TOKEN}&fields=id,caption,media_type,media_url,thumbnail_url,timestamp,status`
    );
    
    if (!response.ok) {
      throw new Error('Erro ao buscar posts do Instagram');
    }
    
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Erro ao buscar posts do Instagram:', error);
    throw error;
  }
}