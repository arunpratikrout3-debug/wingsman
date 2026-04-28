/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Upload, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils.js';

export default function AddRecipe({ onClose, isDarkMode }) {
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);

  const addIngredient = () => setIngredients([...ingredients, '']);
  const addStep = () => setSteps([...steps, '']);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className={cn(
          "w-full max-w-2xl max-h-[90vh] rounded-[2.5rem] overflow-hidden flex flex-col transition-colors duration-500",
          isDarkMode ? "bg-brand-ink border border-white/10" : "bg-white"
        )}
      >
        {/* Header */}
        <div className={cn("px-8 py-6 border-b flex items-center justify-between", isDarkMode ? "border-white/5" : "border-black/5")}>
          <h2 className={cn("font-serif italic text-2xl", isDarkMode ? "text-white" : "text-brand-dark")}>Share your creation</h2>
          <button onClick={onClose} className={cn(
            "p-2 rounded-full transition-colors",
            isDarkMode ? "hover:bg-white/5 text-gray-400" : "hover:bg-brand-soft text-gray-400"
          )}>
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
          {/* Image Upload Area */}
          <div className={cn(
            "group relative aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden",
            isDarkMode ? "bg-white/5 border-white/10 text-gray-500 hover:border-brand-primary/50" : "bg-brand-soft border-gray-200 text-gray-400 hover:border-brand-primary/50"
          )}>
            <Upload size={32} className="mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold">Click to upload food photo</span>
            <span className="text-[10px] uppercase font-black tracking-widest mt-2 opacity-60">Max 5MB • JPG/PNG</span>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] px-2">Recipe Title</label>
            <input 
              type="text" 
              placeholder="e.g. Grandma's Secret Pasta" 
              className={cn(
                "w-full px-6 py-4 border border-transparent rounded-2xl transition-all text-sm font-medium outline-none",
                isDarkMode ? "bg-white/5 text-white focus:border-brand-primary" : "bg-brand-soft text-brand-dark focus:border-brand-primary shadow-inner"
              )}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] px-2">Prep Time</label>
              <input 
                type="text" 
                placeholder="25 min" 
                className={cn(
                  "w-full px-6 py-4 border border-transparent rounded-2xl transition-all text-sm font-medium outline-none",
                  isDarkMode ? "bg-white/5 text-white focus:border-brand-primary" : "bg-brand-soft text-brand-dark focus:border-brand-primary shadow-inner"
                )}
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] px-2">Servings</label>
              <input 
                type="number" 
                placeholder="4" 
                className={cn(
                  "w-full px-6 py-4 border border-transparent rounded-2xl transition-all text-sm font-medium outline-none",
                  isDarkMode ? "bg-white/5 text-white focus:border-brand-primary" : "bg-brand-soft text-brand-dark focus:border-brand-primary shadow-inner"
                )}
              />
            </div>
          </div>

          {/* Ingredients Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] px-2">Ingredients</label>
              <button onClick={addIngredient} className="text-brand-primary hover:scale-110 transition-transform">
                <Plus size={18} />
              </button>
            </div>
            <div className="space-y-3">
              {ingredients.map((_, i) => (
                <div key={i} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={`Ingredient #${i + 1}`} 
                    className={cn(
                      "flex-1 px-6 py-3 border border-transparent rounded-xl transition-all text-sm outline-none",
                      isDarkMode ? "bg-white/5 text-white focus:border-brand-primary" : "bg-brand-soft text-brand-dark focus:border-brand-primary shadow-inner"
                    )}
                  />
                  {i > 0 && (
                    <button className={cn(
                      "p-3 rounded-xl transition-colors",
                      isDarkMode ? "text-red-400 hover:bg-white/5" : "text-red-400 hover:bg-red-50"
                    )}>
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className={cn("p-8 border-t flex gap-4 transition-colors", isDarkMode ? "border-white/5" : "border-black/5")}>
          <button onClick={onClose} className={cn(
            "flex-1 py-4 text-xs font-black uppercase tracking-widest transition-colors",
            isDarkMode ? "text-gray-500 hover:text-white" : "text-gray-400 hover:text-brand-dark"
          )}>
            Cancel
          </button>
          <button className="flex-[2] py-4 bg-brand-primary text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Publish Recipe
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
