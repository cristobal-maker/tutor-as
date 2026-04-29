/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Generator } from './components/Generator';
import { SavedActivities } from './components/SavedActivities';
import { Activity } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [savedActivities, setSavedActivities] = React.useState<Activity[]>(() => {
    const saved = localStorage.getItem('tutoria_pro_activities');
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem('tutoria_pro_activities', JSON.stringify(savedActivities));
  }, [savedActivities]);

  const handleSaveActivity = (activity: Activity) => {
    if (!savedActivities.some(a => a.id === activity.id)) {
      setSavedActivities(prev => [activity, ...prev]);
    }
  };

  const handleRemoveActivity = (id: string) => {
    setSavedActivities(prev => prev.filter(a => a.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            savedActivities={savedActivities} 
            onNavigateToGenerator={() => setActiveTab('generator')}
            onRemove={handleRemoveActivity}
          />
        );
      case 'generator':
        return (
          <Generator 
            onSaveActivity={handleSaveActivity} 
            savedIds={savedActivities.map(a => a.id)} 
          />
        );
      case 'saved':
        return (
          <SavedActivities 
            activities={savedActivities} 
            onRemove={handleRemoveActivity}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FCFCFD]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 md:ml-64 relative overflow-x-hidden pt-16 md:pt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        {/* Decorative elements */}
        <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="fixed bottom-0 left-64 -z-10 w-[400px] h-[400px] bg-emerald-500/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </main>
    </div>
  );
}
