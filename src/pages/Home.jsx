/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import RecipeCard from '../components/RecipeCard.jsx';
import { recipes } from '../data/mockRecipes.js';
import { Sparkles, ArrowRight, Play, Clock, Flame, Star } from 'lucide-react';
import { cn } from '../lib/utils.js';

export default function Home({ onRecipeClick, isDarkMode }) {
  const featuredRecipes = recipes.slice(0, 5);
  const feedRecipes = recipes.slice(5, 12);

  return (
    <div className={cn("min-h-screen transition-colors duration-500", isDarkMode ? "bg-brand-ink" : "bg-brand-soft")}>
      {/* Heavy Bento Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-8 h-auto md:h-[650px]">
          {/* Main Feature - Cinematic Focal Point */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => onRecipeClick(featuredRecipes[0])}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[3rem] cursor-pointer heavy-shadow"
          >
            {/* Cinematic Scanner Effect */}
            <div className="scanner-line z-10 opacity-30 group-hover:opacity-100 transition-opacity" />
            
            <img 
              src={featuredRecipes[0].image} 
              alt={featuredRecipes[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10" />
            
            {/* Binary/Data Overlay Decor */}
            <div className="absolute top-10 right-10 flex flex-col items-end group-hover:translate-x-2 transition-transform duration-700">
               <span className="text-[9px] font-mono font-black text-brand-primary uppercase tracking-[0.4em]">Metadata Path</span>
               <span className="text-[10px] font-mono text-white/40">/v4.8/extraction/saffron</span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-10 space-y-6">
              <div className="flex gap-2">
                <span className="px-5 py-2 bg-brand-primary text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-lg shadow-brand-primary/20 border border-white/20">Extraction Hub</span>
                <span className="px-5 py-2 bg-white/10 backdrop-blur-md text-white border border-white/10 text-[10px] font-black uppercase tracking-[0.3em] rounded-full">Primary Vector</span>
              </div>
              <h2 className="text-white text-5xl md:text-7xl font-serif italic tracking-tighter leading-none text-glow-primary">
                {featuredRecipes[0].title}
              </h2>
              <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-brand-primary overflow-hidden p-0.5">
                    <img src={featuredRecipes[0].authorImage} className="w-full h-full object-cover rounded-full" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold leading-none">{featuredRecipes[0].author}</p>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest mt-1 font-mono">ID: 0x82942</p>
                  </div>
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-4 text-white/80">
                  <div className="flex flex-col items-end">
                    <span className="text-[8px] font-mono uppercase text-white/40">Duration</span>
                    <span className="text-[10px] font-bold tracking-widest uppercase">{featuredRecipes[0].time}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[8px] font-mono uppercase text-white/40">Thermodynamics</span>
                    <span className="text-[10px] font-bold tracking-widest uppercase">400°F</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Features - High Contrast Tiles */}
          {featuredRecipes.slice(1, 3).map((recipe, i) => (
            <motion.div 
              key={recipe.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * i }}
              onClick={() => onRecipeClick(recipe)}
              className="relative group overflow-hidden rounded-[2.5rem] cursor-pointer heavy-shadow h-64 md:h-auto"
            >
              <img 
                src={recipe.image} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="flex items-center gap-1.5 text-brand-accent mb-2">
                  <Star fill="currentColor" size={12} />
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase">{recipe.rating} Rating</span>
                </div>
                <h3 className="text-white text-2xl font-bold leading-tight group-hover:translate-x-2 transition-transform">
                  {recipe.title}
                </h3>
              </div>
            </motion.div>
          ))}

          {/* Large Vertical Spotlight - Dynamic CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={cn(
              "md:col-start-4 md:row-start-1 md:row-span-2 p-12 flex flex-col justify-between rounded-[3rem] border transition-all h-[400px] md:h-auto relative overflow-hidden group",
              isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-black/5 shadow-2xl"
            )}
          >
            {/* Background Texture */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl group-hover:bg-brand-primary/20 transition-colors" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-16 h-16 rounded-3xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <Sparkles size={32} />
              </div>
              <h3 className={cn("text-4xl font-serif italic transition-colors leading-tight", isDarkMode ? "text-white" : "text-brand-dark")}>
                Crafting <br /> the <br /> <span className="text-brand-primary">Next Taste</span>
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                Join our collective of 50k+ gastronomes. Share techniques, discover rare extracts, and build your digital pantry.
              </p>
            </div>
            
            <div className="space-y-4 relative z-10">
              <button className="w-full py-5 bg-brand-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-accent transition-all shadow-xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98]">
                Join Collective
              </button>
              <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Limited Spots Available</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* High-Impact Content Feed */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        <div className="flex items-end justify-between border-b border-black/5 dark:border-white/5 pb-10">
          <div className="space-y-3">
            <span className="text-brand-primary font-black uppercase tracking-[0.5em] text-[10px]">Curation Flow</span>
            <h2 className={cn("text-6xl font-serif italic tracking-tighter", isDarkMode ? "text-white" : "text-brand-dark")}>The Daily Muse</h2>
          </div>
          <button className="hidden md:flex items-center gap-3 text-brand-primary font-black text-[10px] uppercase tracking-widest hover:gap-6 transition-all pb-2 group">
            Explore Full Gallery <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {feedRecipes.map((recipe, i) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <RecipeCard 
                recipe={recipe} 
                isDarkMode={isDarkMode}
                onClick={() => onRecipeClick(recipe)}
              />
            </motion.div>
          ))}
        </div>
        
        {/* Load More Trigger */}
        <div className="pt-20 text-center">
            <button className={cn(
              "px-12 py-6 rounded-[2rem] border font-black text-[10px] uppercase tracking-[0.3em] transition-all hover:scale-105 active:scale-95",
              isDarkMode ? "border-white/10 text-white hover:bg-white/5" : "border-black/5 text-brand-dark hover:bg-brand-soft shadow-xl"
            )}>
              Load More Inspirations
            </button>
        </div>
      </section>

      {/* Global Texture/Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-[100] bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />
    </div>
  );
}
