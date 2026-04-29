import React from 'react';
import { motion } from 'motion/react';
import { Activity, Category } from '../types';
import { Calendar, Tag, ChevronDown, ChevronUp, Copy, Bookmark, Check, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

interface ActivityCardProps {
  activity: Activity;
  isSaved?: boolean;
  onSave?: (activity: Activity) => void;
  onRemove?: (id: string) => void;
}

export function ActivityCard({ activity, isSaved, onSave, onRemove }: ActivityCardProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [isRecentlySaved, setIsRecentlySaved] = React.useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave(activity);
      setIsRecentlySaved(true);
      setTimeout(() => setIsRecentlySaved(false), 2000);
    }
  };

  const copyToClipboard = () => {
    const text = `
Título: ${activity.title}
Objetivo: ${activity.objective}
Desarrollo: ${activity.steps}
Reflexión: ${activity.reflection}
Adaptación: ${activity.adaptation}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categoryColors: Record<Category, string> = {
    'Convivencia': 'bg-red-50 text-red-700 border-red-100',
    'Hábitos de Estudio': 'bg-blue-50 text-blue-700 border-blue-100',
    'Orientación': 'bg-purple-50 text-purple-700 border-purple-100',
    'Bienestar Emocional': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Habilidades Sociales': 'bg-orange-50 text-orange-700 border-orange-100',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
      id={`activity-card-${activity.id}`}
    >
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <span className={cn(
            "px-3 py-1 text-xs font-semibold rounded-full border",
            categoryColors[activity.category] || "bg-gray-50 text-gray-600 border-gray-100"
          )}>
            {activity.category}
          </span>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <Calendar size={14} />
            {new Date(activity.timestamp).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
          {activity.title}
        </h3>
        
        <p className="text-gray-600 text-base leading-relaxed mb-6 font-light italic">
          "{activity.objective}"
        </p>

        <div className="flex items-center gap-2 mb-8">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            {isExpanded ? 'Ver menos' : 'Ver desarrollo completo'}
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <div className="ml-auto flex items-center gap-2">
            <button 
              onClick={copyToClipboard}
              className="p-2 text-gray-400 hover:text-indigo-600 transition-colors bg-gray-50 rounded-lg"
              title="Copiar contenido"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            {onSave && !isSaved && (
              <button 
                onClick={handleSave}
                className={cn(
                  "p-2 transition-all duration-200 rounded-lg",
                  isRecentlySaved ? "text-emerald-600 bg-emerald-50" : "text-gray-400 hover:text-indigo-600 bg-gray-50"
                )}
                title="Guardar"
              >
                {isRecentlySaved ? <Check size={16} /> : <Bookmark size={16} />}
              </button>
            )}
            {onRemove && (
              <button 
                onClick={() => onRemove(activity.id)}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors bg-gray-50 rounded-lg"
                title="Eliminar"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="space-y-8 pt-6 border-t border-gray-50"
          >
            <section>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                Desarrollo de la Sesión
              </h4>
              <div className="prose prose-slate max-w-none text-gray-600 leading-relaxed font-light">
                <ReactMarkdown>{activity.steps}</ReactMarkdown>
              </div>
            </section>

            <section>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                Reflexión y Cierre
              </h4>
              <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-100/50 text-gray-700 italic font-light">
                <ReactMarkdown>{activity.reflection}</ReactMarkdown>
              </div>
            </section>

            <section>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                Adaptación a la Diversidad
              </h4>
              <div className="text-gray-600 font-light text-sm bg-gray-50 p-4 rounded-xl">
                 {activity.adaptation}
              </div>
            </section>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
