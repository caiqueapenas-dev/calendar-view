'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ScheduledPost } from '@/types';
import { listenToScheduledPosts } from '@/lib/firestore';
import PostCard from '@/components/PostCard';
import CalendarView from '@/components/CalendarView';
import { Calendar, Grid, LogOut, Eye, EyeOff } from 'lucide-react';

export default function ClientDashboardPage() {
  const [posts, setPosts] = useState<(ScheduledPost & { id: string })[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showPastPosts, setShowPastPosts] = useState(true);
  const [loading, setLoading] = useState(true);
  const [clientName, setClientName] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Verificar se o cliente está logado
    const clientId = localStorage.getItem('clientId');
    const name = localStorage.getItem('clientName');
    
    if (!clientId) {
      router.push('/client/login');
      return;
    }

    setClientName(name || 'Cliente');

    // Escutar posts do cliente
    const unsubscribe = listenToScheduledPosts((newPosts) => {
      setPosts(newPosts);
      setLoading(false);
    }, clientId);

    return () => unsubscribe();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('clientId');
    localStorage.removeItem('clientName');
    router.push('/client/login');
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setViewMode('grid');
  };

  const filteredPosts = posts.filter(post => {
    const isPast = new Date() > post.scheduledAt;
    const matchesDate = selectedDate 
      ? new Date(post.scheduledAt).toDateString() === selectedDate.toDateString()
      : true;
    
    return matchesDate && (showPastPosts || !isPast);
  });

  const futurePosts = posts.filter(post => new Date() < post.scheduledAt);
  const pastPosts = posts.filter(post => new Date() >= post.scheduledAt);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Carregando posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Olá, {clientName}!</h1>
          <p className="text-gray-400">Visualize seus posts agendados e publicados</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair</span>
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

      {/* Controls */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Visualização</h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowPastPosts(!showPastPosts)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                showPastPosts 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {showPastPosts ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span>{showPastPosts ? 'Mostrar' : 'Ocultar'} Publicados</span>
            </button>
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
        </div>
      </div>

      {/* Content */}
      {viewMode === 'calendar' ? (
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
                {selectedDate ? 'Nenhum post para esta data' : 'Nenhum post encontrado'}
              </h3>
              <p className="text-gray-400">
                {selectedDate 
                  ? 'Não há posts para esta data.' 
                  : showPastPosts 
                    ? 'Não há posts agendados ou publicados.' 
                    : 'Não há posts agendados. Tente mostrar os posts publicados.'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onDelete={() => {}} // Clientes não podem excluir posts
                  showDeleteButton={false}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}