"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShoppingBag } from "lucide-react";

export default function ExampleSection() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
        
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6">
            L&apos;exemple qui parle de lui-même
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Fini les calculs savants sur un coin de table. En quelques clics, l&apos;addition est divisée et chacun sait exactement ce qu&apos;il doit rembourser.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-1 rounded-full text-emerald-600 mt-1">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-slate-700 font-medium">Paul paie 45 600 FCFA de courses pour Anne, Marc et lui.</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-1 rounded-full text-emerald-600 mt-1">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-slate-700 font-medium">L&apos;app divise instantanément : 45 600 FCFA / 3 = 15 200 FCFA.</p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 shadow-2xl relative"
          >
            {/* Décoration UI Type Mobile app */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-200">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-slate-800">Courses Carrefour</h4>
                <p className="text-slate-500">Payé par Paul • 45 600 FCFA</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">P</div>
                  <span className="font-medium">Paul</span>
                </div>
                <div className="text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full">+ 30 400 FCFA</div>
              </div>

              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center text-white font-bold">A</div>
                  <span className="font-medium">Anne</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-600 font-bold">- 15 200 FCFA</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
              </div>

              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">M</div>
                  <span className="font-medium">Marc</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-600 font-bold">- 15 200 FCFA</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
              </div>
            </div>
            
          </motion.div>
        </div>

      </div>
    </section>
  );
}
