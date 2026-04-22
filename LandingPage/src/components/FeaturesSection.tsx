"use client";

import { motion } from "framer-motion";
import { features } from "@/lib/data/features";
import * as Icons from "lucide-react";

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-lg text-slate-600">
            Une suite d&apos;outils pensée pour rendre la gestion d&apos;argent à plusieurs aussi indolore que possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => {
            // @ts-expect-error - dynamic icon loading
            const IconComponent = Icons[feature.icon] || Icons.HelpCircle;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-slate-50 rounded-2xl p-8 hover:bg-slate-100 transition-colors group"
              >
                <div className="bg-indigo-100 text-indigo-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
