import React from 'react';
import { Activity } from '../types';
import { ActivityCard } from './ActivityCard';
import { LayoutDashboard, Sparkles, Plus, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  savedActivities: Activity[];
  onNavigateToGenerator: () => void;
  onRemove: (id: string) => void;
}

export function Dashboard({ savedActivities, onNavigateToGenerator, onRemove }: DashboardProps) {
  const recentActivities = [...savedActivities].sort((a, b) => b.timestamp - a.timestamp).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <header className="mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Hola, Orientador/a</h2>
        <p className="text-gray-500 font-light text-lg">Bienvenido de nuevo a tu asistente de tutoría personalizada.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 rounded-[2rem] text-white shadow-2xl shadow-indigo-500/40 relative overflow-hidden group">
          <Sparkles className="absolute -right-4 -bottom-4 text-white/10 w-32 h-32 rotate-12 group-hover:scale-110 transition-transform duration-500" />
          <p className="text-indigo-100 text-sm font-bold uppercase tracking-widest mb-4">Nueva Dinámica</p>
          <h3 className="text-2xl font-bold mb-6 italic leading-snug">Genera contenido experto en segundos con IA.</h3>
          <button 
            onClick={onNavigateToGenerator}
            className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-2xl font-bold hover:bg-gray-50 transition-all active:scale-95"
          >
            <Plus size={20} /> Empezar Ahora
          </button>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow">
          <div>
            <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Colección</p>
            <h3 className="text-4xl font-bold text-gray-900 tracking-tighter">{savedActivities.length}</h3>
            <p className="text-gray-500 font-light mt-1 text-sm">Actividades guardadas y listas para usar en clase.</p>
          </div>
          <div className="mt-8 flex gap-2 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex-shrink-0" />
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow">
          <div>
            <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Sistema</p>
            <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2">Asistente ESO<br/>Activo y Optimizado</h3>
            <p className="text-gray-500 font-light text-sm">Estamos listos para orientar a alumnos de 12 a 16 años.</p>
          </div>
          <div className="mt-8">
             <div className="w-full bg-indigo-50 h-2 rounded-full overflow-hidden">
               <div className="bg-indigo-600 h-full w-full opacity-50" />
             </div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900">Guardadas Recientemente</h3>
          <button className="text-sm font-bold text-indigo-600 hover:underline">Ver todas</button>
        </div>

        {recentActivities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ActivityCard 
                  activity={activity} 
                  isSaved={true} 
                  onRemove={onRemove}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
            <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-light">Aún no has guardado ninguna actividad.</p>
            <button 
              onClick={onNavigateToGenerator}
              className="mt-4 text-indigo-600 font-bold hover:underline"
            >
              Crear mi primera dinámica
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
