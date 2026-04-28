/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowLeft, Clock, Users, ChefHat, Heart, Share2, Bookmark, Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils.js';

export default function RecipeDetail({ recipe, onBack, isDarkMode }) {
  const [isLiked, setIsLiked] = useState(false);
  const [completedIngredients, setCompletedIngredients] = useState([]);

  const toggleIngredient = (ing) => {
    setCompletedIngredients(prev => 
      prev.includes(ing) ? prev.filter(i => i !== ing) : [...prev, ing]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "fixed inset-0 z-[60] overflow-y-auto transition-colors duration-500",
        isDarkMode ? "bg-brand-ink" : "bg-brand-soft"
      )}
    >
      {/* Top Header */}
      <div className="fixed top-0 inset-x-0 z-10 px-6 py-4 flex items-center justify-between pointer-events-none">
        <button
          onClick={onBack}
          className={cn(
            "pointer-events-auto p-3 rounded-full shadow-2xl transition-all scale-100 hover:scale-110 active:scale-95",
            isDarkMode ? "bg-white/10 backdrop-blur-md text-white border border-white/10" : "bg-white/80 backdrop-blur-md text-brand-dark border border-black/5"
          )}
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-2 pointer-events-auto">
          <button className={cn(
            "p-3 rounded-full shadow-2xl transition-all scale-100 hover:scale-110 active:scale-95",
            isDarkMode ? "bg-white/10 backdrop-blur-md text-white border border-white/10" : "bg-white/80 backdrop-blur-md text-brand-dark border border-black/5"
          )}>
            <Share2 size={24} />
          </button>
          <button className={cn(
            "p-3 rounded-full shadow-2xl transition-all scale-100 hover:scale-110 active:scale-95",
            isDarkMode ? "bg-white/10 backdrop-blur-md text-white border border-white/10" : "bg-white/80 backdrop-blur-md text-brand-dark border border-black/5"
          )}>
            <Bookmark size={24} />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          src={recipe.image}
          alt={recipe.title}
          className={cn(
            "w-full h-full object-cover transition-opacity duration-1000",
            isDarkMode ? "opacity-60" : "opacity-100"
          )}
          referrerPolicy="no-referrer"
        />
        <div className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          isDarkMode ? "bg-gradient-to-t from-brand-ink via-transparent to-black/40" : "bg-gradient-to-t from-brand-soft via-transparent to-black/20"
        )} />
        
        {/* Title Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="inline-block px-6 py-2 bg-brand-primary text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6 premium-shadow">
              Chef Approved
            </span>
            <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tighter shadow-sm">
              {recipe.title}
            </h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-brand-primary bg-white/20 backdrop-blur-md overflow-hidden">
                  <img src={recipe.authorImage} alt={recipe.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-white font-bold">{recipe.author}</p>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest font-black">Gastronomist</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 -mt-8 relative z-0">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12">
          {/* Sidebar: Info & Ingredients */}
          <div className="space-y-12">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Clock, label: 'Time', value: recipe.time },
                { icon: Users, label: 'Yield', value: `${recipe.servings || 4} Servings` },
                { icon: ChefHat, label: 'Skill', value: recipe.difficulty || 'Expert' },
              ].map((stat, i) => (
                <div key={i} className={cn(
                  "flex flex-col items-center justify-center p-4 rounded-3xl border transition-all duration-500",
                  isDarkMode ? "bg-white/5 border-white/5" : "bg-white border-black/5 shadow-xl"
                )}>
                  <stat.icon className="text-brand-primary mb-2" size={20} />
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">{stat.label}</span>
                  <span className={cn("text-xs font-bold whitespace-nowrap", isDarkMode ? "text-white" : "text-brand-dark")}>{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div className={cn(
              "rounded-[2rem] p-8 border transition-all duration-500",
              isDarkMode ? "bg-white/5 border-white/5 shadow-2xl" : "bg-white border-black/5 shadow-2xl"
            )}>
              <h3 className={cn(
                "font-display font-bold text-xl mb-6 flex items-center justify-between transition-colors",
                isDarkMode ? "text-white" : "text-brand-dark"
              )}>
                Ingredients
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-500">{recipe.ingredients.length} items</span>
              </h3>
              <div className="space-y-3">
                {recipe.ingredients.map((ing, i) => {
                  const isDone = completedIngredients.includes(ing);
                  return (
                    <div 
                      key={i} 
                      onClick={() => toggleIngredient(ing)}
                      className={cn(
                        "group flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border",
                        isDone 
                          ? (isDarkMode ? "bg-brand-primary/10 border-brand-primary/20" : "bg-green-50 border-green-100") 
                          : (isDarkMode ? "hover:bg-white/5 border-transparent" : "hover:bg-brand-soft border-transparent")
                      )}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                        isDone 
                          ? "bg-brand-primary border-brand-primary text-white" 
                          : (isDarkMode ? "border-gray-700 group-hover:border-brand-primary" : "border-gray-200 group-hover:border-brand-primary")
                      )}>
                        {isDone && <Check size={12} strokeWidth={4} />}
                      </div>
                      <span className={cn(
                        "text-sm font-medium transition-all",
                        isDone 
                          ? (isDarkMode ? "text-brand-primary/70 line-through opacity-70" : "text-green-700 line-through opacity-50") 
                          : (isDarkMode ? "text-gray-300" : "text-gray-700")
                      )}>
                        {ing}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Like Action Call */}
            <div 
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "p-8 rounded-[2rem] cursor-pointer transition-all text-center border overflow-hidden relative",
                isLiked 
                  ? "bg-brand-primary text-white border-brand-primary shadow-[0_20px_50px_-15px_rgba(255,107,53,0.5)]" 
                  : (isDarkMode ? "bg-white/5 border-white/5 text-white" : "bg-white border-black/5 text-brand-dark shadow-xl")
              )}
            >
              <Heart size={40} className="mx-auto mb-3" fill={isLiked ? "currentColor" : "none"} />
              <p className="font-bold">Add to your collection</p>
              <p className={cn("text-[10px] uppercase tracking-widest mt-1", isLiked ? "text-white/70" : "text-gray-400")}>
                Already loved by {recipe.likes.toLocaleString()} people
              </p>
            </div>
          </div>

          {/* Main Content: Steps */}
          <div className="space-y-12">
            <h2 className={cn(
              "font-serif italic text-4xl border-b pb-8 transition-colors",
              isDarkMode ? "text-white border-white/10" : "text-brand-dark border-black/5"
            )}>
              Preparation Steps
            </h2>
            <div className="space-y-10">
              {recipe.steps.map((step, i) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={i}
                  className="flex gap-8 items-start group"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center font-display font-black text-brand-primary text-2xl group-hover:scale-110 transition-transform shadow-lg shadow-brand-primary/5">
                    {i + 1}
                  </div>
                  <div className="pt-2">
                    <p className={cn(
                      "leading-relaxed text-xl transition-colors",
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    )}>
                      {step}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-32" />
    </motion.div>
  );
}
