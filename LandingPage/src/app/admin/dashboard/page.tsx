"use client";

import StatCard from "@/components/admin/StatCard";
import DonutChart from "@/components/admin/DonutChart";
import LineChart from "@/components/admin/LineChart";
import { Users, Home, Banknote, UserPlus, Sparkles } from "lucide-react";

export default function AdminDashboardPage() {
  // Données fictives pour les graphiques
  const recentSignupsData = [12, 19, 15, 25, 22, 30, 28, 35, 32, 40, 38, 45, 50, 48, 55, 60, 58, 65, 70, 68, 75, 80, 78, 85, 90, 88, 95, 100, 110, 120];
  const donutData = [75, 25]; // Dépenses vs Remboursements

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-100">Vue d&apos;ensemble</h1>
        <div className="text-sm text-slate-400 bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
          Dernière mise à jour : Aujourd&apos;hui à 14:32
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatCard title="Utilisateurs inscrits" value="1 284" icon={Users} trend="up" trendLabel="12%" />
        <StatCard title="Groupes actifs" value="347" icon={Home} trend="up" trendLabel="8%" />
        <StatCard title="Volume total géré" value="128 450 000 FCFA" icon={Banknote} trend="up" trendLabel="24%" />
        <StatCard title="Nouveaux inscrits (24h)" value="12" icon={UserPlus} trend="neutral" trendLabel="Stable" />
        <StatCard title="Nouveaux groupes (24h)" value="5" icon={Sparkles} trend="down" trendLabel="2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-100 mb-6">Inscriptions (30 derniers jours)</h2>
          <div className="h-64">
            <LineChart data={recentSignupsData} />
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-sm flex flex-col items-center">
          <h2 className="text-xl font-bold text-slate-100 mb-6 w-full text-left">Répartition des flux</h2>
          <div className="flex-1 flex items-center justify-center w-full">
             <DonutChart 
                data={donutData} 
                labels={["Dépenses", "Remboursements"]} 
                colors={["#4F46E5", "#10B981"]}
             />
          </div>
        </div>
      </div>
    </div>
  );
}
