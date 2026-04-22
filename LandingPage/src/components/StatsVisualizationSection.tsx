"use client";

import { motion } from "framer-motion";

export default function StatsVisualizationSection() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Prenez le contrôle de vos dépenses
          </h2>
          <p className="text-slate-400 text-lg">
            Des graphiques clairs pour comprendre où part votre argent et qui a payé quoi. Fini les mauvaises surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Camembert graphique en CSS (Pie Chart) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800 rounded-3xl p-8 border border-slate-700 flex flex-col items-center"
          >
            <h3 className="text-xl font-bold mb-8">Répartition par catégorie</h3>
            <div className="relative w-48 h-48 rounded-full mb-8" style={{
              background: "conic-gradient(#4F46E5 0% 40%, #10B981 40% 65%, #F59E0B 65% 95%, #F43F5E 95% 100%)"
            }}>
              {/* Trou au centre pour effet donut */}
              <div className="absolute inset-0 m-auto w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center shadow-inner">
                <span className="font-bold text-xl">450 000 FCFA</span>
              </div>
            </div>
            <div className="w-full flex justify-center gap-4 text-xs font-medium flex-wrap">
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-indigo-600"></span> Nourriture 40%</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Transport 25%</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Logement 30%</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-rose-500"></span> Loisirs 5%</div>
            </div>
          </motion.div>

          {/* Card 2: Barres horizontales de balance */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800 rounded-3xl p-8 border border-slate-700 flex flex-col"
          >
            <h3 className="text-xl font-bold mb-8 text-center">Balances actuelles</h3>
            <div className="flex-1 flex flex-col justify-center gap-6">
              
              <div className="w-full">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">Sophie</span>
                  <span className="text-emerald-400 font-bold">+ 45 000 FCFA</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "80%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="bg-emerald-500 h-3 rounded-full"
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">Thomas</span>
                  <span className="text-rose-400 font-bold">- 12 500 FCFA</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 flex justify-end">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "30%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="bg-rose-500 h-3 rounded-full"
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">Léa</span>
                  <span className="text-rose-400 font-bold">- 32 500 FCFA</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 flex justify-end">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "50%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="bg-rose-500 h-3 rounded-full"
                  />
                </div>
              </div>

            </div>
          </motion.div>

          {/* Card 3: Courbe (SVG path) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800 rounded-3xl p-8 border border-slate-700 flex flex-col md:col-span-2 lg:col-span-1"
          >
            <h3 className="text-xl font-bold mb-8 text-center">Évolution sur 7 jours</h3>
            <div className="flex-1 w-full flex items-end relative h-40">
              {/* Sub-grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between border-l border-b border-slate-700 pb-6 pl-2">
                <div className="border-b border-slate-700/50 w-full h-0"></div>
                <div className="border-b border-slate-700/50 w-full h-0"></div>
                <div className="border-b border-slate-700/50 w-full h-0"></div>
              </div>
              <svg viewBox="0 0 400 150" className="w-full h-full overflow-visible z-10 pl-2 pb-6">
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path 
                  d="M0 130 C 50 110, 100 140, 150 90 C 200 40, 250 80, 300 20 C 350 0, 400 0, 400 0 V 150 H 0 Z" 
                  fill="url(#gradient)" 
                />
                <motion.path 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  d="M0 130 C 50 110, 100 140, 150 90 C 200 40, 250 80, 300 20 C 350 -10, 400 -10, 400 -10" 
                  fill="none" 
                  stroke="#4F46E5" 
                  strokeWidth="4" 
                  strokeLinecap="round" 
                />
                <circle cx="150" cy="90" r="5" fill="#10B981" />
                <circle cx="300" cy="20" r="5" fill="#10B981" />
              </svg>
              <div className="absolute bottom-0 w-full flex justify-between text-xs text-slate-500 pl-2">
                <span>Lun</span>
                <span>Mer</span>
                <span>Ven</span>
                <span>Dim</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
