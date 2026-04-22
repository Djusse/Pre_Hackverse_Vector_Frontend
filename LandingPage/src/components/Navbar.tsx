import Link from "next/link";
import { Wallet } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-indigo-500">
            SplitEase
          </span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <Link href="#features" className="hover:text-indigo-600 transition-colors">Fonctionnalités</Link>
          <Link href="#how-it-works" className="hover:text-indigo-600 transition-colors">Comment ça marche</Link>
          <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Tarifs</Link>
        </div>

        <div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm shadow-indigo-200">
            Commencer gratuitement
          </button>
        </div>
      </div>
    </nav>
  );
}
