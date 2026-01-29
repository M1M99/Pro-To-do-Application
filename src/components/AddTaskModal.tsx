import { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import type { Status } from '../types';
import toast from 'react-hot-toast';

export default function AddTaskModal() {
  // Store-dan lazım olanları götürürük
  const { isModalOpen, closeModal, addTask } = useTaskStore();

  // Formun lokal state-i
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<Status>('TODO');

  // Əgər modal bağlıdırsa, heç nə göstərmə (null qaytar)
  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Səhifənin yenilənməsinin qarşısını al
    
    if (!title.trim()) return; // Boş task yaratmayaq

    addTask(title, status); // Taskı store-a göndər
    toast.success('Task uğurla Added! 🚀'); // Mesaj veririk
    // Formu təmizlə və modalı bağla
    setTitle('');
    setStatus('TODO');
    closeModal();
  };

  return (
    // Overlay (Arxa fonu qaraltmaq üçün) - kənara basanda bağlansın
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={closeModal}
    >
      {/* Modalın özü (Ağ qutu) - içə basanda bağlanmasın deyə stopPropagation */}
      <div 
        className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">✨ Yeni Task Yarat</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          
          {/* Başlıq Inputu */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Nə etmək lazımdır?
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Məs: React öyrən..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              autoFocus
            />
          </div>

          {/* Status Seçimi */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Başlanğıc Statusu
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
            >
              <option value="TODO">Görüləcək (Todo)</option>
              <option value="IN_PROGRESS">Prosesdə (In Progress)</option>
              <option value="DONE">Hazır (Done)</option>
            </select>
          </div>

          {/* Düymələr */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Ləğv et
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >   
              Create
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}