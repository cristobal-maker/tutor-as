import React from 'react';
import { Activity } from '../types';
import { ActivityCard } from './ActivityCard';
import { Bookmark, Search, SortAsc, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SavedActivitiesProps {
  activities: Activity[];
  onRemove: (id: string) => void;
}

export function SavedActivities({ activities, onRemove }: SavedActivitiesProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterCategory, setFilterCategory] = React.useState<string>('All');
  const [sortOrder, setSortOrder] = React.useState<'recent' | 'oldest'>('recent');

  const filtered = activities.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         a.objective.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || a.category === filterCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    return sortOrder === 'recent' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
  });

  const categories = ['All', ...Array.from(new Set(activities.map(a => a.category)))];

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Tu Colección</h2>
          <p className="text-gray-500 font-light text-lg">Gestiona y revisa todas tus dinámicas de tutoría diseñadas.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar actividad..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-100 bg-white rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm w-full md:w-56"
            />
          </div>
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 border border-gray-100 bg-white rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm outline-none cursor-pointer"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'All' ? 'Todas las categorías' : c}</option>
            ))}
          </select>
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'recent' | 'oldest')}
            className="px-3 py-2 border border-gray-100 bg-white rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm outline-none cursor-pointer"
          >
            <option value="recent">Más recientes primero</option>
            <option value="oldest">Más antiguos primero</option>
          </select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((activity) => (
              <motion.div
                key={activity.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <ActivityCard 
                  activity={activity} 
                  isSaved={true} 
                  onRemove={onRemove}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-32 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
          <Bookmark size={48} className="mx-auto text-gray-200 mb-4" />
          <p className="text-gray-400 font-light text-lg">
            {searchTerm || filterCategory !== 'All' ? 'No se encontraron resultados para tu búsqueda.' : 'Tu colección está vacía.'}
          </p>
        </div>
      )}
    </div>
  );
}
