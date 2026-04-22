/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import UserStatusBadge from "@/components/admin/UserStatusBadge";
import { adminGroups } from "@/lib/data/admin-groups";
import { Eye, Trophy } from "lucide-react";

export default function GroupesPage() {
  const [filter, setFilter] = useState("Tous");
  
  // Sort by volume descending
  const sortedGroups = [...adminGroups].sort((a, b) => b.volume - a.volume);

  const filteredGroups = sortedGroups.filter(grp => {
    if (filter === "Tous") return true;
    return grp.status === filter;
  });

  const columns = [
    { header: "ID", accessorKey: "id" },
    { 
      header: "Nom du Groupe", 
      accessorKey: "name",
      cell: (item: any) => <span className="font-semibold">{item.name}</span>
    },
    { header: "Membres", accessorKey: "members" },
    { header: "Création", accessorKey: "creation" },
    { 
      header: "Volume géré", 
      accessorKey: "volume",
      cell: (item: any) => {
        const index = sortedGroups.findIndex(g => g.id === item.id);
        const formatVolume = new Intl.NumberFormat("fr-FR").format(item.volume) + " FCFA";
        
        return (
          <div className="flex items-center gap-2">
            <span className="font-mono bg-slate-700/30 px-2 py-1 rounded text-slate-300">
              {formatVolume}
            </span>
            {index === 0 && <span title="1er en volume"><Trophy className="w-4 h-4 text-amber-400" /></span>}
            {index === 1 && <span title="2e en volume"><Trophy className="w-4 h-4 text-slate-300" /></span>}
            {index === 2 && <span title="3e en volume"><Trophy className="w-4 h-4 text-amber-700" /></span>}
          </div>
        );
      }
    },
    { 
      header: "Statut", 
      accessorKey: "status",
      cell: (item: any) => <UserStatusBadge status={item.status} />
    },
    { 
      header: "Actions", 
      accessorKey: "actions",
      cell: () => (
        <button 
          className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors flex items-center gap-2"
          title="Voir détail"
          onClick={() => alert("Implémentation de la modale de détail à venir.")}
        >
          <Eye className="w-4 h-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Groupes</h1>
          <p className="text-slate-400 mt-1">Supervisez l&apos;activité des différents groupes de la plateforme.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <label className="text-sm text-slate-400 font-medium">Filtrer par statut :</label>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl py-2 pl-3 pr-8 text-sm text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
          >
            <option value="Tous">Tous</option>
            <option value="Actif">Actifs</option>
            <option value="Supprimé">Supprimés</option>
          </select>
        </div>
      </div>

      <DataTable data={filteredGroups} columns={columns} itemsPerPage={8} />

    </div>
  );
}
