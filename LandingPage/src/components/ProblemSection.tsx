"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    { emoji: "😤", text: "Qui a payé quoi déjà ?" },
    { emoji: "😰", text: "Je lui dois combien, moi ?" },
    { emoji: "😩", text: "On s'en sort plus avec tous ces virements..." },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden flex flex-col items-center">
      <div className="max-w-5xl mx-auto px-4 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            Vous vous reconnaissez ?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100/60 rotate-1 hover:rotate-0 transition-transform duration-300"
            >
              <div className="text-5xl mb-4">{problem.emoji}</div>
              <p className="text-xl font-medium text-slate-700">&quot;{problem.text}&quot;</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center gap-4 text-indigo-600"
          >
            <ArrowDown className="w-8 h-8 animate-bounce" />
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-500">
              SplitEase règle tout ça.
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
