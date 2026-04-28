/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles } from 'lucide-react';
import RecipeCard from '../components/RecipeCard.jsx';
import { recipes } from '../data/mockRecipes.js';
import { cn } from '../lib/utils.js';

const categories = ['All', 'Veg', 'Seafood', 'Dessert', 'Breakfast', 'Dinner', 'Quick', 'Italian', 'Asian', 'Bakery'];

export default function Explore({ onRecipeClick, isDarkMode }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecipes = recipes.filter(r => {
    const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         r.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Balanced 3-column split for "Heavy" Masonry
  const col1 = filteredRecipes.filter((_, i) => i % 3 === 0);
  const col2 = filteredRecipes.filter((_, i) => i % 3 === 1);
  const col3 = filteredRecipes.filter((_, i) => i % 3 === 2);

  return (
    <div className={cn("min-h-screen transition-colors duration-500", isDarkMode ? "bg-brand-ink" : "bg-brand-soft")}>
      <header className="max-w-7xl mx-auto px-6 pt-32 pb-16 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <motion.span
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="text-brand-primary font-black uppercase tracking-[0.6em] text-[10px]"
            >
              Curated Discovery
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn("font-serif italic text-7xl md:text-8xl tracking-tighter leading-none", isDarkMode ? "text-white" : "text-brand-dark")}
            >
              The Archive
            </motion.h1>
            <p className={cn("max-w-sm font-medium text-lg leading-snug", isDarkMode ? "text-gray-500" : "text-gray-400")}>
              Sourcing the finest inspirations from artisan kitchens across the globe.
            </p>
          </div>
          
          <div className="relative group w-full md:w-[450px]">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-primary transition-colors" size={22} />
            <input 
              type="text" 
              placeholder="Search by flavor, chef, or region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full pl-16 pr-8 py-7 rounded-[2.5rem] border focus:outline-none focus:ring-8 transition-all font-bold text-sm",
                isDarkMode 
                  ? "bg-white/5 border-white/10 text-white placeholder-gray-600 focus:ring-brand-primary/10 focus:border-brand-primary/40 shadow-2xl" 
                  : "bg-white border-black/5 text-brand-dark placeholder-gray-400 focus:ring-brand-primary/5 focus:border-brand-primary/20 shadow-2xl"
              )}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all border",
                activeCategory === cat 
                  ? "bg-brand-primary text-white border-brand-primary shadow-xl shadow-brand-primary/30 scale-105" 
                  : (isDarkMode 
                      ? "bg-white/5 text-gray-500 border-white/10 hover:border-white/20" 
                      : "bg-white text-gray-500 border-black/5 hover:border-gray-200 shadow-md"
                    )
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 pb-32">
        <AnimatePresence mode="popLayout">
          {filteredRecipes.length > 0 ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col md:flex-row gap-12"
            >
              {[col1, col2, col3].map((column, colIndex) => (
                <div key={colIndex} className="flex-1 flex flex-col gap-12">
                  {column.map((recipe) => (
                    <RecipeCard 
                      key={recipe.id} 
                      recipe={recipe} 
                      isDarkMode={isDarkMode}
                      onClick={() => onRecipeClick(recipe)} 
                    />
                  ))}
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                "text-center py-48 rounded-[4rem] border-2 border-dashed flex flex-col items-center justify-center space-y-6 transition-all",
                isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-black/5 shadow-2xl"
              )}
            >
              <div className={cn("w-24 h-24 rounded-[2rem] flex items-center justify-center rotate-12 bg-brand-primary/10 text-brand-primary")}>
                <Sparkles size={48} />
              </div>
              <div className="space-y-2">
                <p className={cn("text-4xl font-serif italic", isDarkMode ? "text-white" : "text-brand-dark")}>Flavor path exhausted</p>
                <p className="text-gray-500 text-sm max-w-xs font-medium">Try adjusting your filters or search palette to find something truly unique.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
