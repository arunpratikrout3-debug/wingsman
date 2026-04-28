/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils.js';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import Profile from './pages/Profile.jsx';
import Journal from './pages/Journal.jsx';
import Collections from './pages/Collections.jsx';
import RecipeDetail from './components/RecipeDetail.jsx';
import AddRecipe from './components/AddRecipe.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initial Loading Simulation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Update body class for tailwind dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home onRecipeClick={setSelectedRecipe} isDarkMode={isDarkMode} />;
      case 'explore':
        return <Explore onRecipeClick={setSelectedRecipe} isDarkMode={isDarkMode} />;
      case 'profile':
        return <Profile onRecipeClick={setSelectedRecipe} isDarkMode={isDarkMode} />;
      case 'journal':
        return <Journal isDarkMode={isDarkMode} />;
      case 'collections':
        return <Collections isDarkMode={isDarkMode} />;
      default:
        return <Home onRecipeClick={setSelectedRecipe} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-700 selection:bg-brand-primary/20 selection:text-brand-primary",
      isDarkMode ? "mesh-gradient-dark text-white" : "bg-brand-soft text-brand-dark"
    )}>
      <AnimatePresence>
        {isLoading ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            className={cn(
              "fixed inset-0 z-[100] flex flex-col items-center justify-center p-8 text-center overflow-hidden",
              isDarkMode ? "bg-brand-ink" : "bg-white"
            )}
          >
            {/* Cyberpunk Scanner Background during Load */}
            {isDarkMode && <div className="scanner-line opacity-20" />}
            
            <motion.div
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative group mb-12"
            >
              <div className="w-24 h-24 bg-brand-primary rounded-[2rem] flex items-center justify-center text-white font-serif italic font-black text-5xl shadow-[0_0_80px_rgba(255,107,53,0.4)] group-hover:scale-110 transition-transform duration-500">
                W
              </div>
              <div className="absolute -inset-8 bg-brand-primary/10 blur-[60px] rounded-full animate-pulse" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <h1 className="font-serif italic text-4xl md:text-6xl tracking-tighter text-glow-primary">Wingman</h1>
              <div className="flex flex-col items-center gap-1 font-mono uppercase">
                <span className={cn("text-[9px] tracking-[0.5em] font-black", isDarkMode ? "text-brand-primary" : "text-brand-primary")}>System Initialization</span>
                <span className={cn("text-[10px] tracking-widest", isDarkMode ? "text-gray-600" : "text-gray-400")}>Parsing Culinary Nexus...</span>
              </div>
            </motion.div>

            <div className={`absolute bottom-20 w-64 h-px ${isDarkMode ? 'bg-white/10' : 'bg-gray-100'} overflow-hidden`}>
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                className="w-full h-full bg-brand-primary shadow-[0_0_10px_rgba(255,107,53,1)]"
              />
            </div>
          </motion.div>
        ) : (
          <>
            <Navbar 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              onAddClick={() => setIsAddModalOpen(true)} 
              isDarkMode={isDarkMode}
              toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            />
            
            <main className="relative z-0">
               {/* Ambient Background Glows */}
               {isDarkMode && (
                 <div className="fixed inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-primary/5 blur-[120px] rounded-full" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/5 blur-[120px] rounded-full" />
                 </div>
               )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={{ opacity: 0, filter: 'blur(10px)', y: -20 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* Modals & Overlays */}
            <AnimatePresence>
              {selectedRecipe && (
                <RecipeDetail 
                  recipe={selectedRecipe} 
                  isDarkMode={isDarkMode}
                  onBack={() => setSelectedRecipe(null)} 
                />
              )}
              {isAddModalOpen && (
                <AddRecipe 
                  isDarkMode={isDarkMode}
                  onClose={() => setIsAddModalOpen(false)} 
                />
              )}
            </AnimatePresence>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
