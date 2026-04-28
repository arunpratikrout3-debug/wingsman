/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Settings, Plus, LayoutGrid, Bookmark, Grid3X3, ArrowUpRight } from 'lucide-react';
import { recipes } from '../data/mockRecipes.js';
import RecipeCard from '../components/RecipeCard.jsx';
import { useState } from 'react';
import { cn } from '../lib/utils.js';

export default function Profile({ onRecipeClick, isDarkMode }) {
  const [activeTab, setActiveTab] = useState('my-recipes');
  const userRecipes = recipes.slice(0, 4);
  const savedRecipes = recipes.slice(5, 11);

  const stats = [
    { label: 'Recipes', value: '24' },
    { label: 'Followers', value: '1.2k' },
    { label: 'Following', value: '450' },
  ];

  return (
    <div className={cn("min-h-screen transition-colors duration-500", isDarkMode ? "bg-brand-ink" : "bg-brand-soft")}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-32">
        {/* Heavy Profile Header */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-12 items-center mb-24">
          <div className="relative mx-auto md:mx-0">
            <div className={cn(
              "w-48 h-48 md:w-56 md:h-56 rounded-[3.5rem] bg-gradient-to-tr from-brand-primary to-brand-accent p-1 heavy-shadow rotate-3 hover:rotate-0 transition-transform duration-700",
              isDarkMode ? "shadow-brand-primary/20" : "shadow-brand-primary/10"
            )}>
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
                alt="Profile"
                className={cn(
                  "w-full h-full object-cover rounded-[3.3rem] border-8",
                  isDarkMode ? "border-brand-ink" : "border-white"
                )}
                referrerPolicy="no-referrer"
              />
            </div>
            <button className="absolute -bottom-2 -right-2 p-5 bg-brand-primary text-white rounded-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all shadow-brand-primary/30">
              <Plus size={24} strokeWidth={3} />
            </button>
          </div>

          <div className="text-center md:text-left space-y-6">
            <div className="space-y-2">
              <div className="flex flex-col md:flex-row md:items-center gap-4 justify-center md:justify-start">
                <h1 className={cn("font-serif italic text-6xl tracking-tighter", isDarkMode ? "text-white" : "text-brand-dark")}>Isabella Rossi</h1>
                <div className="px-5 py-2 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-brand-primary text-[10px] font-black uppercase tracking-[0.3em] w-fit mx-auto md:mx-0">Pro Chef</div>
              </div>
              <p className={cn("text-lg font-medium max-w-lg transition-colors", isDarkMode ? "text-gray-500" : "text-gray-400")}>
                Culinary explorer & experimental home chef. Sharing my passion for Mediterranean textures and bold spices. ✨
              </p>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-12">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className={cn("text-3xl font-serif italic tracking-tight", isDarkMode ? "text-white" : "text-brand-dark")}>{stat.value}</div>
                  <div className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex md:flex-col gap-4 justify-center">
            <button className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-xl hover:scale-105 transition-all">
              Edit Studio
            </button>
            <button className={cn(
              "p-4 rounded-2xl border transition-all flex items-center justify-center",
              isDarkMode ? "bg-white/5 border-white/10 text-gray-400 hover:text-white" : "bg-white border-black/5 text-gray-400 hover:text-brand-dark shadow-xl"
            )}>
              <Settings size={22} />
            </button>
          </div>
        </div>

        {/* Studio Tabs */}
        <div className="space-y-16">
          <div className={cn("flex items-center justify-center gap-16 border-b pb-8", isDarkMode ? "border-white/5" : "border-black/5")}>
            {[
              { id: 'my-recipes', icon: Grid3X3, label: 'My Creations' },
              { id: 'saved', icon: Bookmark, label: 'Saved Library' },
              { id: 'collections', icon: LayoutGrid, label: 'Shared Spaces' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] transition-all pb-2 group",
                  activeTab === tab.id ? "text-brand-primary" : (isDarkMode ? "text-gray-600 hover:text-gray-400" : "text-gray-400 hover:text-gray-600")
                )}
              >
                <tab.icon size={18} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="studio-tab-heavy"
                    className="absolute -bottom-[33px] inset-x-0 h-1 bg-brand-primary rounded-t-full shadow-[0_-4px_12px_rgba(255,107,53,0.4)]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Heavy Content Grid */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16"
          >
            {(activeTab === 'my-recipes' ? userRecipes : savedRecipes).map((recipe) => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe} 
                isDarkMode={isDarkMode}
                onClick={() => onRecipeClick(recipe)} 
              />
            ))}
            
            {/* Action Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={cn(
                "aspect-[4/5] rounded-[3.5rem] border-2 border-dashed flex flex-col items-center justify-center gap-6 cursor-pointer group transition-all",
                isDarkMode ? "bg-white/5 border-white/10 hover:border-brand-primary/40" : "bg-white border-black/5 shadow-2xl hover:border-brand-primary/40"
              )}
            >
              <div className="w-20 h-20 rounded-[2rem] bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform">
                <Plus size={40} strokeWidth={3} />
              </div>
              <div className="text-center">
                <p className={cn("text-2xl font-serif italic mb-1", isDarkMode ? "text-white" : "text-brand-dark")}>New Inspiration</p>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 justify-center">
                  Publish to Studio <ArrowUpRight size={14} />
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
