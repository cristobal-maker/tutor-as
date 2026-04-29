import React from 'react';
import { LayoutDashboard, Sparkles, Bookmark, Settings, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
    { id: 'generator', label: 'Generador de Actividades', icon: Sparkles },
    { id: 'saved', label: 'Actividades Guardadas', icon: Bookmark },
  ];

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-sm md:hidden border border-gray-100"
        id="mobile-menu-toggle"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-8 px-4">
            Tutoría<span className="text-indigo-600 font-light">Pro</span>
          </h1>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`sidebar-link-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group",
                  activeTab === item.id 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <item.icon size={18} className={cn(
                  "transition-colors",
                  activeTab === item.id ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600"
                )} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-8 left-0 w-full px-8">
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Usuario</p>
            <p className="text-sm font-semibold text-gray-900 truncate">Docente Orientador</p>
          </div>
        </div>
      </div>
    </>
  );
}
