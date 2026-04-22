import { CheckCircle2, XCircle } from "lucide-react";

export default function UserStatusBadge({ status }: { status: "Actif" | "Archivé" | "Supprimé" | string }) {
  if (status === "Actif") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Actif
      </span>
    );
  }
  
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20" title="Données conservées (RGPD)">
      <XCircle className="w-3.5 h-3.5" />
      {status}
    </span>
  );
}
