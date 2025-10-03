'use client';

import { ScheduledPost } from '@/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Trash2, Clock, Calendar } from 'lucide-react';

interface PostCardProps {
  post: ScheduledPost & { id: string };
  onDelete: (postId: string) => void;
  showDeleteButton?: boolean;
}

export default function PostCard({ post, onDelete, showDeleteButton = true }: PostCardProps) {
  const handleDelete = () => {
    if (confirm('Tem certeza que deseja excluir este post agendado?')) {
      onDelete(post.id);
    }
  };

  const isPast = new Date() > post.scheduledAt;
  const statusColor = isPast ? 'text-green-400' : 'text-yellow-400';

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Mídia */}
      <div className="h-48 bg-gray-700 flex items-center justify-center">
        <img
          src={post.mediaUrl}
          alt="Preview do post"
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzlDQTNBRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBu8m8gZW5jb250cmFkYTwvdGV4dD48L3N2Zz4=';
          }}
        />
      </div>

      {/* Conteúdo */}
      <div className="p-4">
        {/* Nome da página */}
        <div className="text-xs text-gray-400 mb-2">
          {post.pageName}
        </div>

        {/* Legenda */}
        <div className="text-sm text-gray-200 mb-4 whitespace-pre-wrap">
          {post.caption}
        </div>

        {/* Rodapé */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-yellow-400" />
            <div className="text-xs text-gray-400">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>
                  {format(post.scheduledAt, 'dd/MM/yyyy', { locale: ptBR })}
                </span>
              </div>
              <div className={statusColor}>
                {format(post.scheduledAt, 'HH:mm', { locale: ptBR })}
              </div>
            </div>
          </div>

          {showDeleteButton && (
            <button
              onClick={handleDelete}
              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
              title="Excluir post"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status */}
        <div className="mt-2">
          <span className={`text-xs px-2 py-1 rounded-full ${
            isPast 
              ? 'bg-green-900/30 text-green-400' 
              : 'bg-yellow-900/30 text-yellow-400'
          }`}>
            {isPast ? 'Publicado' : 'Agendado'}
          </span>
        </div>
      </div>
    </div>
  );
}