"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-8">
      {/* Search Bar */}
      <div className="hidden md:flex relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
        <input 
          type="text" 
          placeholder="Rechercher un utilisateur, un groupe..." 
          className="w-full bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      {/* spacer for mobile */}
      <div className="md:hidden"></div>

      <div className="flex items-center gap-6">
        <button className="relative text-slate-400 hover:text-slate-200 transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-slate-900"></span>
        </button>
        <div className="h-8 w-px bg-slate-800"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-200">Super Admin</p>
            <p className="text-xs text-slate-500">admin@splitease.com</p>
          </div>
          <UserCircle className="h-10 w-10 text-slate-400" />
        </div>
      </div>
    </header>
  );
}
