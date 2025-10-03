'use client';

import { useState, useEffect } from 'react';
import { InstagramPage } from '@/types';
import { fetchInstagramPages } from '@/lib/instagram';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (postData: {
    pageId: string;
    pageName: string;
    mediaUrl: string;
    caption: string;
    scheduledAt: Date;
  }) => void;
}

export default function ScheduleModal({ isOpen, onClose, onSave }: ScheduleModalProps) {
  const [pages, setPages] = useState<InstagramPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    pageId: '',
    mediaUrl: '',
    caption: '',
    date: '',
    time: ''
  });

  useEffect(() => {
    if (isOpen) {
      loadPages();
    }
  }, [isOpen]);

  const loadPages = async () => {
    setLoading(true);
    try {
      const instagramPages = await fetchInstagramPages();
      setPages(instagramPages);
    } catch (error) {
      console.error('Erro ao carregar páginas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.pageId || !formData.mediaUrl || !formData.caption || !formData.date || !formData.time) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    const selectedPage = pages.find(p => p.id === formData.pageId);
    if (!selectedPage) return;

    const scheduledAt = new Date(`${formData.date}T${formData.time}`);
    
    onSave({
      pageId: formData.pageId,
      pageName: selectedPage.name,
      mediaUrl: formData.mediaUrl,
      caption: formData.caption,
      scheduledAt
    });

    // Reset form
    setFormData({
      pageId: '',
      mediaUrl: '',
      caption: '',
      date: '',
      time: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-2xl font-bold mb-4">Agendar Novo Post</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Página do Instagram</label>
            {loading ? (
              <div className="bg-gray-700 p-3 rounded-lg text-center">
                Carregando páginas...
              </div>
            ) : (
              <select
                value={formData.pageId}
                onChange={(e) => setFormData({ ...formData, pageId: e.target.value })}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                required
              >
                <option value="">Selecione uma página</option>
                {pages.map((page) => (
                  <option key={page.id} value={page.id}>
                    {page.name} (@{page.username})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">URL da Mídia</label>
            <input
              type="url"
              value={formData.mediaUrl}
              onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
              placeholder="https://exemplo.com/imagem.jpg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Legenda</label>
            <textarea
              value={formData.caption}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white h-24 resize-none"
              placeholder="Digite a legenda do post..."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Data</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hora</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Salvar Agendamento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}