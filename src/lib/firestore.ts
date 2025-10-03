import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  where,
  getDocs
} from 'firebase/firestore';
import { db, ensureAuth } from './firebase';
import { ScheduledPost, Client } from '@/types';
import { fetchPublishedPosts } from './instagram-posts';

export async function addScheduledPost(post: Omit<ScheduledPost, 'id' | 'createdAt'>) {
  try {
    await ensureAuth(); // Garantir autenticação antes de fazer a operação
    const docRef = await addDoc(collection(db, 'scheduled_posts'), {
      ...post,
      createdAt: serverTimestamp(),
      status: 'scheduled'
    });
    return docRef.id;
  } catch (error) {
    console.error('Erro ao adicionar post agendado:', error);
    throw error;
  }
}

export function listenToScheduledPosts(
  callback: (posts: (ScheduledPost & { id: string })[]) => void,
  clientId?: string
) {
  let unsubscribe: (() => void) | null = null;

  // Garantir autenticação antes de criar o listener
  ensureAuth().then(() => {
    // Versão simplificada - sem filtros complexos para evitar erro de índices
    const q = query(collection(db, 'scheduled_posts'));

    unsubscribe = onSnapshot(q, async (snapshot) => {
      const scheduledPosts: (ScheduledPost & { id: string })[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        scheduledPosts.push({
          id: doc.id,
          ...data,
          scheduledAt: data.scheduledAt.toDate(),
          createdAt: data.createdAt.toDate()
        } as ScheduledPost & { id: string });
      });
      
      // Filtrar posts agendados no cliente se necessário
      const filteredScheduledPosts = clientId 
        ? scheduledPosts.filter(post => post.clientId === clientId)
        : scheduledPosts;

      // Se for um cliente específico, buscar posts publicados do Instagram
      let publishedPosts: (ScheduledPost & { id: string })[] = [];
      if (clientId) {
        try {
          const client = await getClient(clientId);
          if (client) {
            publishedPosts = await fetchPublishedPosts(client);
          }
        } catch (error) {
          console.error('Erro ao buscar posts publicados:', error);
        }
      }

      // Combinar posts agendados e publicados
      const allPosts = [...filteredScheduledPosts, ...publishedPosts];
      
      // Ordenar por data
      allPosts.sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
      
      callback(allPosts);
    });
  }).catch((error) => {
    console.error('Erro de autenticação:', error);
    callback([]); // Retornar array vazio em caso de erro
  });

  // Retornar função de unsubscribe
  return () => {
    if (unsubscribe) {
      unsubscribe();
    }
  };
}

export async function deleteScheduledPost(postId: string) {
  try {
    await deleteDoc(doc(db, 'scheduled_posts', postId));
  } catch (error) {
    console.error('Erro ao excluir post agendado:', error);
    throw error;
  }
}

export async function createClient(client: Omit<Client, 'id' | 'createdAt'>, clientId?: string) {
  try {
    await ensureAuth(); // Garantir autenticação antes de fazer a operação
    const docRef = await addDoc(collection(db, 'clients'), {
      ...client,
      id: clientId || '', // Usar o ID fornecido ou string vazia
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    throw error;
  }
}

export async function getClient(clientId: string): Promise<Client | null> {
  try {
    await ensureAuth(); // Garantir autenticação antes de fazer a operação
    
    // Buscar pelo campo 'id' dentro do documento
    const q = query(
      collection(db, 'clients'),
      where('id', '==', clientId)
    );
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      console.log(`Cliente com ID ${clientId} não encontrado`);
      return null;
    }
    
    const doc = snapshot.docs[0];
    const data = doc.data();
    console.log(`Cliente encontrado:`, data);
    
    return {
      id: data.id || doc.id, // Usar o ID do campo ou o ID do documento
      ...data,
      createdAt: data.createdAt.toDate()
    } as Client;
  } catch (error) {
    console.error('Erro ao buscar cliente:', error);
    throw error;
  }
}

export async function updateClient(clientId: string, updates: Partial<Client>): Promise<void> {
  try {
    await ensureAuth();
    
    const q = query(
      collection(db, 'clients'),
      where('id', '==', clientId)
    );
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      throw new Error(`Cliente com ID ${clientId} não encontrado`);
    }
    
    const docRef = snapshot.docs[0].ref;
    await docRef.update(updates);
    
    console.log(`Cliente ${clientId} atualizado com sucesso`);
  } catch (error) {
    console.error('Erro ao atualizar cliente:', error);
    throw error;
  }
}