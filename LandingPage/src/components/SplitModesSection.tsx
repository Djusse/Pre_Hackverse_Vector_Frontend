"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplitModesSection() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: "equal",
      label: "Équitable",
      title: "Division automatique en parts égales",
      description: "Le grand classique. Une addition de 90 000 FCFA pour 3 personnes ? L'app indique 30 000 FCFA chacun.",
      visual: (
        <div className="flex gap-4 items-end justify-center h-40 font-mono font-bold text-lg">
          <div className="flex flex-col items-center gap-2"><div className="w-16 h-24 bg-indigo-500 rounded-t border-b-4 border-indigo-700 flex items-center justify-center text-white text-sm">30k</div><span className="text-slate-600">Paul</span></div>
          <div className="flex flex-col items-center gap-2"><div className="w-16 h-24 bg-indigo-500 rounded-t border-b-4 border-indigo-700 flex items-center justify-center text-white text-sm">30k</div><span className="text-slate-600">Léa</span></div>
          <div className="flex flex-col items-center gap-2"><div className="w-16 h-24 bg-indigo-500 rounded-t border-b-4 border-indigo-700 flex items-center justify-center text-white text-sm">30k</div><span className="text-slate-600">Marc</span></div>
        </div>
      )
    },
    {
      id: "exact",
      label: "Montants exacts",
      title: "Chacun paie exactement ce qu'il a consommé",
      description: "Si Léa a pris juste une salade et Paul un menu complet, saisissez les montants exacts.",
      visual: (
        <div className="flex gap-4 items-end justify-center h-40 font-mono font-bold text-lg">
          <div className="flex flex-col items-center gap-2"><div className="w-16 h-32 bg-emerald-500 rounded-t border-b-4 border-emerald-700 flex items-center justify-center text-white text-sm">45k</div><span className="text-slate-600">Paul</span></div>
          <div className="flex flex-col items-center gap-2"><div className="w-16 h-12 bg-emerald-500 rounded-t border-b-4 border-emerald-700 flex items-center justify-center text-white text-sm">15k</div><span className="text-slate-600">Léa</span></div>
          <div className="flex flex-col items-center gap-2"><div className="w-16 h-24 bg-emerald-500 rounded-t border-b-4 border-emerald-700 flex items-center justify-center text-white text-sm">30k</div><span className="text-slate-600">Marc</span></div>
        </div>
      )
    },
    {
      id: "shares",
      label: "Par parts",
      title: "Parfait pour les couples ou les revenus inégaux",
      description: "Paul & Léa (couple = 2 parts) paient 200 000 FCFA, Marc (solo = 1 part) paie 100 000 FCFA pour un Airbnb à 300 000 FCFA.",
      visual: (
        <div className="flex gap-4 items-end justify-center h-40 font-mono font-bold text-lg">
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 bg-violet-500 rounded border-b-4 border-violet-700 flex flex-col items-center justify-center text-white"><span className="text-sm">200k</span><span className="text-xs opacity-80">(2 parts)</span></div>
            <span className="text-slate-600">Couple</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-12 bg-violet-500 rounded border-b-4 border-violet-700 flex flex-col items-center justify-center text-white"><span className="text-sm">100k</span><span className="text-xs opacity-80">(1 part)</span></div>
            <span className="text-slate-600">Marc</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            3 modes de répartition
          </h2>
          <p className="text-lg text-slate-600">S&apos;adapte à toutes les configurations de dépense.</p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-slate-100 flex flex-col md:flex-row gap-8 min-h-[400px]">
          
          <div className="md:w-1/3 flex flex-col gap-3">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={`text-left px-5 py-4 rounded-xl font-bold transition-all ${
                  activeTab === i 
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 translate-x-2" 
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="md:w-2/3 bg-slate-50 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{tabs[activeTab].title}</h3>
                  <p className="text-base text-slate-600 leading-relaxed mb-8">
                    {tabs[activeTab].description}
                  </p>
                </div>
                
                <div className="mt-auto border-t border-slate-200 pt-6">
                  {tabs[activeTab].visual}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
