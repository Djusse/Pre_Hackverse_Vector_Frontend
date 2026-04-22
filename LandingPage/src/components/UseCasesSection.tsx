"use client";

import { motion } from "framer-motion";
import { usecases } from "@/lib/data/usecases";
import * as Icons from "lucide-react";

export default function UseCasesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            Pour toutes les occasions
          </h2>
          <p className="text-lg text-slate-600">SplitEase s&apos;adapte à votre mode de vie, et non l&apos;inverse.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {usecases.map((usecase, i) => {
            // @ts-expect-error - dynamic icon loading from string name
            const IconComponent = Icons[usecase.icon] || Icons.Star;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.4 }}
                className="bg-white border-2 border-slate-100 rounded-3xl p-8 hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-slate-50 text-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{usecase.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {usecase.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
