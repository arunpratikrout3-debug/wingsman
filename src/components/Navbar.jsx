/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Search, User, Home, Compass, Bookmark, BookOpen, Sun, Moon, Plus, LayoutGrid, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils.js';

export default function Navbar({ activeTab, setActiveTab, onAddClick, isDarkMode, toggleDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const navItems = [
    { id: 'home', icon: Home, label: 'Neural Feed' },
    { id: 'explore', icon: Compass, label: 'Nexus' },
    { id: 'collections', icon: LayoutGrid, label: 'Vaults' },
    { id: 'journal', icon: BookOpen, label: 'Records' },
    { id: 'profile', icon: User, label: 'Identity' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 inset-x-0 z-[100] transition-all duration-700 px-6 pointer-events-none",
      isScrolled ? "py-4" : "py-8"
    )}>
      <div className={cn(
        "max-w-7xl mx-auto rounded-[2rem] transition-all duration-700 flex items-center justify-between px-8 py-4 border pointer-events-auto",
        isScrolled 
          ? (isDarkMode ? "glass-card heavy-shadow" : "bg-white/90 backdrop-blur-3xl border-black/5 shadow-2xl")
          : (isDarkMode ? "bg-transparent border-transparent" : "bg-transparent border-transparent")
      )}>
        {/* Left: Terminal Brand */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-4 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-14 h-14 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-brand-primary/40 rotate-0 group-hover:rotate-12 transition-all duration-500">
               <Terminal size={24} strokeWidth={3} />
            </div>
            <div className="absolute -inset-2 bg-brand-primary/20 blur-2xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
          </div>
          <div className="hidden md:block">
            <span className={cn(
              "font-serif italic text-3xl tracking-tighter transition-colors block leading-none",
              isDarkMode ? "text-white" : "text-brand-dark"
            )}>
              Wingman
            </span>
            <span className="text-[9px] font-mono font-black text-brand-primary tracking-[0.4em] uppercase mt-1 block">Vector.v4.0</span>
          </div>
        </div>

        {/* Center: Command Hub */}
        <div className="hidden lg:flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1.5 rounded-[1.5rem] border border-black/5 dark:border-white/5 premium-blur">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "relative flex items-center gap-2.5 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] transition-all group overflow-hidden",
                activeTab === item.id 
                  ? "text-brand-primary" 
                  : (isDarkMode ? "text-gray-500 hover:text-white" : "text-gray-400 hover:text-brand-dark")
              )}
            >
              <item.icon size={14} className={cn(
                "transition-transform",
                activeTab === item.id ? "scale-110" : "group-hover:scale-125"
              )} />
              <span className="relative z-10">{item.label}</span>
              {activeTab === item.id && (
                <motion.div
                  layoutId="nav-pill-futuristic"
                  className={cn(
                    "absolute inset-0 z-[0] rounded-[1.25rem] border transition-colors",
                    isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-black/5 shadow-sm"
                  )}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Right: Telemetry & Actions */}
        <div className="flex items-center gap-4">
           {/* Digital Clock Telemetry */}
           <div className="hidden xl:flex flex-col items-end mr-4 font-mono">
              <span className={cn("text-[10px] font-bold tracking-widest uppercase", isDarkMode ? "text-white/40" : "text-gray-400")}>System Time</span>
              <span className={cn("text-xs font-black", isDarkMode ? "text-brand-primary" : "text-brand-dark")}>
                {time.toLocaleTimeString([], { hour12: false })}
              </span>
           </div>

           <div className={cn(
            "flex items-center gap-1 p-1 rounded-2xl border",
            isDarkMode ? "bg-white/5 border-white/10" : "bg-brand-soft border-black/5"
          )}>
            <button 
              onClick={toggleDarkMode}
              className={cn(
                "p-3 rounded-xl transition-all",
                isDarkMode ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/40" : "bg-white text-brand-primary shadow-sm"
              )}
            >
              {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
          
          <button 
            onClick={onAddClick}
            className="px-8 py-5 bg-brand-primary text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.4em] shadow-[0_20px_50px_-10px_rgba(255,107,53,0.4)] hover:scale-[1.05] active:scale-[0.98] transition-all group flex items-center gap-3 border border-brand-primary text-glow-primary"
          >
            <Plus size={20} strokeWidth={4} className="group-hover:rotate-180 transition-transform duration-700" />
            <span className="hidden xl:inline">Initialize</span>
          </button>
        </div>
      </div>

      {/* Mobile Futuristic Dock */}
      <div className={cn(
        "lg:hidden fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 p-2 rounded-[2rem] border transition-all duration-700 glass-card z-[100] heavy-shadow pointer-events-auto",
        isDarkMode ? "bg-brand-ink/90 border-white/10" : "bg-white/90 border-black/5"
      )}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "relative p-4 rounded-2xl transition-all",
              activeTab === item.id ? "text-brand-primary" : (isDarkMode ? "text-gray-500" : "text-gray-400")
            )}
          >
            <item.icon size={22} strokeWidth={activeTab === item.id ? 3 : 2} />
            {activeTab === item.id && (
              <motion.div
                layoutId="nav-dock-mobile"
                className="absolute inset-0 bg-brand-primary/10 rounded-2xl border border-brand-primary/20"
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
