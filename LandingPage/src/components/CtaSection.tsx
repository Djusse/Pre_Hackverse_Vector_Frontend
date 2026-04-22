"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export default function CtaSection() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-indigo-600">
      {/* Background decorations */}
      <div className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-white">
          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" opacity="0.3" />
          <path d="M0 50 C 50 100 80 0 100 50 Z" fill="currentColor" opacity="0.2" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/20">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Prêt à simplifier <br className="hidden md:block" /> vos dépenses ?
          </h2>
          <p className="text-indigo-100 text-xl font-medium mb-12 max-w-2xl mx-auto">
            Rejoignez des milliers de groupes qui utilisent SplitEase pour préserver leurs amitiés et leur portefeuille.
          </p>

          <button className="bg-white text-indigo-600 hover:bg-slate-50 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-indigo-900/50 hover:scale-105 transform">
            Commencer maintenant — c&apos;est gratuit
          </button>
          
          <p className="text-indigo-200 mt-6 text-sm font-medium">
            Aucune carte bancaire requise. Configuration en 30 secondes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
