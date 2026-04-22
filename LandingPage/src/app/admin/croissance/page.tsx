/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import LineChart from "@/components/admin/LineChart";
import { UserPlus, Sparkles } from "lucide-react";
import { adminUsers } from "@/lib/data/admin-users";

export default function CroissancePage() {
  // Données fictives pour les dernières 24h
  const hourlyData = [2, 1, 0, 0, 0, 1, 3, 5, 8, 12, 15, 14, 18, 22, 25, 20, 18, 15, 24, 28, 26, 22, 18, 12];

  // Obtenir les 5 derniers inscrits
  const latestUsers = [...adminUsers]
    .sort((a, b) => new Date(b.registration).getTime() - new Date(a.registration).getTime())
    .slice(0, 5);

  const columns = [
    { 
      header: "Utilisateur", 
      accessorKey: "name",
      cell: (item: any) => <span className="font-semibold text-slate-200">{item.name}</span>
    },
    { header: "Email", accessorKey: "email" },
    { header: "Heure d'inscription", accessorKey: "registration" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-100 mb-1">Croissance</h1>
        <p className="text-slate-400">Pulsation en direct de l&apos;adoption de la plateforme.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard title="Nouveaux utilisateurs (24h)" value="12" icon={UserPlus} trend="up" trendLabel="4 depuis hier" />
        <StatCard title="Nouveaux groupes (24h)" value="5" icon={Sparkles} trend="down" trendLabel="1 depuis hier" />
      </div>

      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-sm w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-100">Activité horaire (24h)</h2>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            En direct
          </span>
        </div>
        <div className="h-64 pt-4 pb-2">
          <LineChart data={hourlyData} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-500">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>23:59</span>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-100">5 derniers inscrits</h2>
        <DataTable data={latestUsers} columns={columns} itemsPerPage={5} />
      </div>
    </div>
  );
}
