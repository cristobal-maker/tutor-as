import React from 'react';
import { generateActivity } from '../services/geminiService';
import { Activity, Category } from '../types';
import { Sparkles, Loader2, ArrowRight, Search, Bookmark } from 'lucide-react';
import { ActivityCard } from './ActivityCard';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface GeneratorProps {
  onSaveActivity: (activity: Activity) => void;
  savedIds: string[];
}

export function Generator({ onSaveActivity, savedIds }: GeneratorProps) {
  const [topic, setTopic] = React.useState('');
  const [category, setCategory] = React.useState<Category>('Convivencia');
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<Activity | null>(null);

  const categories: Category[] = [
    'Convivencia',
    'Hábitos de Estudio',
    'Orientación',
    'Bienestar Emocional',
    'Habilidades Sociales',
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    try {
      const activity = await generateActivity(topic, category);
      setResult(activity);
    } catch (error) {
      alert("Hubo un error al generar la actividad. Por favor intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium mb-4"
        >
          <Sparkles size={16} /> IA Orientadora activa
        </motion.div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Diseñar Nueva Actividad</h2>
        <p className="text-gray-500 text-lg font-light max-w-2xl mx-auto">
          Introduce un tema o problemática que quieras trabajar con tu alumnado y nuestra IA diseñará una sesión completa para ti.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl shadow-indigo-500/5 mb-12">
        <form onSubmit={handleGenerate} className="space-y-8">
          <div>
            <label className="block text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">¿Sobre qué quieres trabajar?</label>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ej. Prevención del ciberacoso, Técnicas de subrayado..."
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all font-light text-lg text-gray-900 placeholder:text-gray-400"
                id="generator-topic-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">Categoría de la Tutoría</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border",
                    category === cat 
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/25" 
                      : "bg-white text-gray-600 border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !topic.trim()}
            className={cn(
              "w-full flex items-center justify-center gap-3 py-5 rounded-2xl font-bold text-lg transition-all transform active:scale-[0.98]",
              isLoading 
                ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                : "bg-indigo-600 text-white shadow-xl shadow-indigo-500/30 hover:bg-indigo-700 hover:-translate-y-0.5"
            )}
            id="generate-button"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={24} />
                Diseñando actividad...
              </>
            ) : (
              <>
                Generar Dinámica
                <ArrowRight size={24} />
              </>
            )}
          </button>
        </form>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pt-12 border-t border-gray-100"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-900">Resultado Generado</h3>
              {!savedIds.includes(result.id) && (
                <button
                  onClick={() => onSaveActivity(result)}
                  className="flex items-center gap-2 px-6 py-2 bg-white border border-indigo-100 text-indigo-600 rounded-full hover:bg-indigo-50 transition-colors font-semibold"
                >
                  <Bookmark size={18} />
                  Guardar en mi Colección
                </button>
              )}
            </div>
            <ActivityCard 
              activity={result} 
              isSaved={savedIds.includes(result.id)}
              onSave={onSaveActivity}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
