import { Wallet } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Wallet className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-800">SplitEase</span>
            </div>
            <p className="text-slate-500 mb-6">
              La façon la plus simple de gérer vos dépenses en groupe, sans friction et sans disputes.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-4">Produit</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Fonctionnalités</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Cas d&apos;usage</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Tarifs</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Nouveautés</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-4">Entreprise</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">À propos</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Carrières</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-4">Légal</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Conditions d&apos;utilisation</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Confidentialité</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">Mentions légales</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-slate-200 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2026 SplitEase. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <span className="cursor-pointer hover:text-indigo-600">Twitter</span>
            <span className="cursor-pointer hover:text-indigo-600">LinkedIn</span>
            <span className="cursor-pointer hover:text-indigo-600">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
