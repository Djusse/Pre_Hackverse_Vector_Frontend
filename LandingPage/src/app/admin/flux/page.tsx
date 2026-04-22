/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import BarChart from "@/components/admin/BarChart";
import { ArrowUpRight, ArrowDownRight, Scale } from "lucide-react";
import { adminTransactions } from "@/lib/data/admin-transactions";

export default function FluxPage() {
  const totalDepenses = 98200;
  const totalRemboursements = 30250;
  const balance = totalDepenses - totalRemboursements;

  // Données fictives pour 12 mois
  const barData = [12000, 15000, 18000, 14000, 22000, 28000, 35000, 42000, 38000, 45000, 52000, 65000];

  const columns = [
    { header: "Date", accessorKey: "date" },
    { 
      header: "Type", 
      accessorKey: "type",
      cell: (item: any) => (
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
          item.type === 'Dépense' 
            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
            : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
        }`}>
          {item.type}
        </span>
      )
    },
    { header: "Groupe", accessorKey: "group", cell: (item: any) => <span className="font-semibold text-slate-300">{item.group}</span> },
    { header: "Utilisateur", accessorKey: "user" },
    { 
      header: "Montant", 
      accessorKey: "amount",
      cell: (item: any) => (
        <span className="font-mono text-slate-200">
          {new Intl.NumberFormat("fr-FR").format(item.amount)} FCFA
        </span>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-100 mb-1">Flux Financiers</h1>
        <p className="text-slate-400">Analyse globale des transactions transitant par l&apos;application.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total des dépenses créées" value={`${new Intl.NumberFormat("fr-FR").format(totalDepenses)} FCFA`} icon={ArrowDownRight} />
        <StatCard title="Total des remboursements effectués" value={`${new Intl.NumberFormat("fr-FR").format(totalRemboursements)} FCFA`} icon={ArrowUpRight} />
        <StatCard title="Solde non remboursé" value={`${new Intl.NumberFormat("fr-FR").format(balance)} FCFA`} icon={Scale} />
      </div>

      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-sm w-full">
        <h2 className="text-xl font-bold text-slate-100 mb-6">Évolution des volumes (12 derniers mois)</h2>
        <div className="h-64 w-full pt-8 pb-2">
          <BarChart data={barData} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-500 font-medium">
          <span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span>
          <span>Juil</span><span>Aoû</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Déc</span>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-100">10 dernières transactions</h2>
        <DataTable data={adminTransactions} columns={columns} itemsPerPage={10} />
      </div>
    </div>
  );
}
