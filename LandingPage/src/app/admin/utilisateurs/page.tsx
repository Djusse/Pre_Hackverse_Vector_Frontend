/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import UserStatusBadge from "@/components/admin/UserStatusBadge";
import DeleteModal from "@/components/admin/DeleteModal";
import { adminUsers } from "@/lib/data/admin-users";
import { Search, Trash2 } from "lucide-react";

export default function UtilisateursPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState(adminUsers);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = () => {
    if (userToDelete) {
      setUsers(users.map(u => u.id === userToDelete ? { ...u, status: "Archivé" } : u));
    }
  };

  const columns = [
    { header: "ID", accessorKey: "id" },
    { 
      header: "Utilisateur", 
      accessorKey: "name",
      cell: (item: any) => (
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="text-xs text-slate-400">{item.email}</p>
        </div>
      )
    },
    { header: "Date d'inscription", accessorKey: "registration" },
    { 
      header: "Statut", 
      accessorKey: "status",
      cell: (item: any) => <UserStatusBadge status={item.status} />
    },
    { 
      header: "Actions", 
      accessorKey: "actions",
      cell: (item: any) => (
        <button 
          onClick={() => setUserToDelete(item.id)}
          disabled={item.status === "Archivé"}
          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-400"
          title="Supprimer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Utilisateurs</h1>
          <p className="text-slate-400 mt-1">Gérez les inscriptions et les statuts des membres.</p>
        </div>
        
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <DataTable data={filteredUsers} columns={columns} itemsPerPage={8} />

      <DeleteModal 
        isOpen={!!userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleDelete}
        title="Archiver l'utilisateur ?"
        description="Cette action va geler le compte de l'utilisateur. Conformément au RGPD, ses données financières liées aux groupes sont conservées pour l'intégrité des calculs."
      />
    </div>
  );
}
