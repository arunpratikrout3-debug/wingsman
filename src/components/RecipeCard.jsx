/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Clock, Star } from 'lucide-react';
import LikeButton from './LikeButton.jsx';
import { cn } from '../lib/utils.js';

export default function RecipeCard({ recipe, onClick, isDarkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      onClick={onClick}
      className="group cursor-pointer relative"
    >
      {/* Futuristic Glow Backdrop */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-brand-primary/0 via-brand-primary/0 to-brand-accent/0 group-hover:from-brand-primary/20 group-hover:via-brand-primary/10 group-hover:to-brand-accent/30 rounded-[4rem] blur-2xl transition-all duration-700 opacity-0 group-hover:opacity-100" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[3.5rem] heavy-shadow mb-8 border border-white/5 group-hover:border-brand-primary/30 transition-all duration-700 glass-card">
        {/* Scanner Line Specific to Card */}
        <div className="scanner-line z-20 opacity-0 group-hover:opacity-20 transition-opacity" />
        
        <img
          src={recipe.image}
          alt={recipe.title}
          className={cn(
            "w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110",
            isDarkMode && "opacity-80 group-hover:opacity-100"
          )}
          referrerPolicy="no-referrer"
        />
        
        {/* Floating Badges */}
        <div className="absolute top-8 left-8 flex flex-col gap-2 scale-90 group-hover:scale-100 transition-transform origin-top-left duration-500">
          <span className={cn(
            "px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg backdrop-blur-sm border transition-all",
            isDarkMode ? "bg-black/40 text-white border-white/10" : "bg-white/80 text-brand-dark border-black/5"
          )}>
            {recipe.category}
          </span>
        </div>

        <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 z-10">
          <LikeButton />
        </div>

        {/* Bottom Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        
        <div className="absolute inset-x-0 bottom-0 p-10 pt-20">
          <div className="flex items-center gap-2 mb-4">
             <div className="flex text-brand-accent gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill={i < Math.floor(recipe.rating) ? "currentColor" : "none"} strokeWidth={i < Math.floor(recipe.rating) ? 0 : 2} />
                ))}
             </div>
             <span className="text-white/60 text-[10px] font-black uppercase tracking-widest">{recipe.rating}</span>
          </div>
          <h3 className="text-white text-4xl font-serif italic leading-[0.9] tracking-tighter group-hover:text-glow-primary transition-all duration-500">
            {recipe.title}
          </h3>
        </div>
      </div>

      <div className="flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[1.25rem] bg-brand-primary/10 overflow-hidden border border-brand-primary/20 rotate-6 group-hover:rotate-0 transition-transform">
            <img src={recipe.authorImage} alt={recipe.author} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className={cn("text-sm font-black uppercase tracking-tighter transition-colors", isDarkMode ? "text-white" : "text-brand-dark")}>
              {recipe.author}
            </p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-0.5">Gastronomist</p>
          </div>
        </div>
        
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-2xl border transition-all",
          isDarkMode ? "bg-white/5 border-white/5 text-gray-400" : "bg-white border-black/5 text-gray-400 group-hover:text-brand-primary shadow-lg"
        )}>
          <Clock size={14} />
          <span className="text-[10px] font-black uppercase tracking-[0.1em] leading-none">{recipe.time}</span>
        </div>
      </div>
    </motion.div>
  );
}
