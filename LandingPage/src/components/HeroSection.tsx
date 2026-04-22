"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden flex flex-col items-center text-center px-4">
      {/* Background decoration */}
      <div className="absolute top-0 -translate-y-12 w-full flex justify-center opacity-40 pointer-events-none -z-10">
        <div className="w-[800px] h-[500px] bg-indigo-300 rounded-[100%] blur-[120px]" />
        <div className="absolute right-[10%] top-[40%] w-[400px] h-[300px] bg-emerald-200 rounded-[100%] blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
          Fini les prises de tête <br className="hidden md:block" /> pour les remboursements
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Gestion transparente pour vos voyages, colocations et sorties entre amis. Gardez les comptes clairs et préservez vos amitiés.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all flex items-center gap-2 group shadow-lg shadow-indigo-600/20 w-full sm:w-auto justify-center">
            Créer un groupe
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white border-2 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 text-slate-700 px-8 py-3.5 rounded-full text-lg font-semibold transition-all flex items-center gap-2 w-full sm:w-auto justify-center">
            <PlayCircle className="w-5 h-5" />
            Voir la démo
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-16 w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-4 border border-slate-100 flex items-center justify-center relative min-h-[400px]"
      >
        {/* SVG Illustration: Réseau de paiements */}
        <svg viewBox="0 0 800 400" className="w-full h-full text-slate-200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Lignes de connexion (dettes) */}
          <path d="M400 200 L200 100" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />
          <path d="M400 200 L200 300" stroke="#10B981" strokeWidth="4" />
          <path d="M400 200 L600 100" stroke="#10B981" strokeWidth="4" />
          <path d="M400 200 L600 300" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />
          
          <path d="M200 100 L200 300" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M600 100 L600 300" stroke="#CBD5E1" strokeWidth="2" />
          
          {/* Bulles montants */}
          <rect x="250" y="230" width="80" height="30" rx="15" fill="#D1FAE5" />
          <text x="290" y="250" fill="#047857" fontSize="12" fontWeight="bold" textAnchor="middle">+45k FCFA</text>
          
          <rect x="470" y="130" width="80" height="30" rx="15" fill="#D1FAE5" />
          <text x="510" y="150" fill="#047857" fontSize="12" fontWeight="bold" textAnchor="middle">+22k FCFA</text>

          {/* Avatars */}
          <circle cx="400" cy="200" r="45" fill="#4F46E5" />
          <text x="400" y="206" fill="white" fontSize="20" fontWeight="bold" textAnchor="middle">VOUS</text>
          
          <circle cx="200" cy="100" r="35" fill="#F43F5E" />
          <text x="200" y="106" fill="white" fontSize="16" fontWeight="bold" textAnchor="middle">ANNE</text>

          <circle cx="200" cy="300" r="35" fill="#10B981" />
          <text x="200" y="306" fill="white" fontSize="16" fontWeight="bold" textAnchor="middle">MARC</text>

          <circle cx="600" cy="100" r="35" fill="#F59E0B" />
          <text x="600" y="106" fill="white" fontSize="16" fontWeight="bold" textAnchor="middle">LÉA</text>

          <circle cx="600" cy="300" r="35" fill="#3B82F6" />
          <text x="600" y="306" fill="white" fontSize="16" fontWeight="bold" textAnchor="middle">TOM</text>
        </svg>
      </motion.div>
    </section>
  );
}
