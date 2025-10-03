'use client';

import { useState, useEffect } from 'react';
import { ScheduledPost } from '@/types';
import { addScheduledPost, listenToScheduledPosts, deleteScheduledPost } from '@/lib/firestore';
import ScheduleModal from '@/components/ScheduleModal';
import PostCard from '@/components/PostCard';
import CalendarView from '@/components/CalendarView';
import { Plus, Calendar, Grid } from 'lucide-react';

export default function AdminPage() {
  const [posts, setPosts] = useState<(ScheduledPost & { id: string })[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToScheduledPosts((newPosts) => {
      setPosts(newPosts);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSavePost = async (postData: {
    pageId: string;
    pageName: string;
    mediaUrl: string;
    caption: string;
    scheduledAt: Date;
  }) => {
    try {
      // Adicionar clientId se a página for de um cliente importado
      const postWithClientId = {
        ...postData,
        clientId: postData.pageId // Usar o pageId como clientId
      };
      
      await addScheduledPost(postWithClientId);
      // O listener do Firestore irá atualizar automaticamente a lista
    } catch (error) {
      console.error('Erro ao salvar post:', error);
      alert('Erro ao salvar post. Tente novamente.');
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deleteScheduledPost(postId);
      // O listener do Firestore irá atualizar automaticamente a lista
    } catch (error) {
      console.error('Erro ao excluir post:', error);
      alert('Erro ao excluir post. Tente novamente.');
    }
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setViewMode('grid');
  };

  const filteredPosts = selectedDate 
    ? posts.filter(post => {
        const postDate = new Date(post.scheduledAt);
        return postDate.toDateString() === selectedDate.toDateString();
      })
    : posts;

  const futurePosts = posts.filter(post => new Date() < post.scheduledAt);
  const pastPosts = posts.filter(post => new Date() >= post.scheduledAt);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Dashboard de Conteúdo</h1>
        <p className="text-gray-400">Planeje e visualize o calendário de posts do seu cliente</p>
      </div>

      {/* Actions */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Calendário Interno</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Grade</span>
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'calendar' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Calendário</span>
            </button>
          </div>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Agendar Novo Post</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-400">{posts.length}</div>
          <div className="text-sm text-gray-400">Total de Posts</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="text-2xl font-bold text-yellow-400">{futurePosts.length}</div>
          <div className="text-sm text-gray-400">Agendados</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-400">{pastPosts.length}</div>
          <div className="text-sm text-gray-400">Publicados</div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Carregando posts...</p>
        </div>
      ) : viewMode === 'calendar' ? (
        <CalendarView posts={posts} onDateClick={handleDateClick} />
      ) : (
        <div>
          {selectedDate && (
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Posts para {selectedDate.toLocaleDateString('pt-BR')}
              </h3>
              <button
                onClick={() => setSelectedDate(null)}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Ver todos os posts
              </button>
            </div>
          )}
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-2">
                {selectedDate ? 'Nenhum post para esta data' : 'Nenhum post agendado'}
              </h3>
              <p className="text-gray-400 mb-4">
                {selectedDate 
                  ? 'Não há posts agendados para esta data.' 
                  : 'Comece agendando seu primeiro post!'
                }
              </p>
              {!selectedDate && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Agendar Primeiro Post
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onDelete={handleDeletePost}
                  showDeleteButton={true}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      <ScheduleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSavePost}
      />
    </div>
  );
}