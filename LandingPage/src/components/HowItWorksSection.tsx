"use client";

import { motion } from "framer-motion";
import { Users, Receipt, ArrowRightLeft } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      icon: Users,
      title: "Créez votre groupe",
      description: "Invitez vos amis par email ou via un lien partagé. Idéal pour votre prochain voyage ou pour la vie en colocation."
    },
    {
      icon: Receipt,
      title: "Enregistrez chaque dépense",
      description: "Ajoutez les frais au fur et à mesure. Précisez qui a payé et qui est concerné. Ajoutez même le ticket de caisse en photo."
    },
    {
      icon: ArrowRightLeft,
      title: "Laissez la magie opérer",
      description: "Le calcul est automatique ! Vous savez instantanément qui doit quoi, avec un nombre de virements fortement optimisé."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-900 text-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-slate-300 text-lg">En 3 étapes simples, libérez-vous des calculs fastidieux.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line (hidden on mobile) */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-indigo-500/10 via-indigo-500/50 to-emerald-500/10 -z-0"></div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-indigo-600 border-4 border-slate-900 flex items-center justify-center mb-6 shadow-xl shadow-indigo-900/20">
                <step.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
