import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";

// Pseudo-middleware d'authentification super-admin pour la démonstration
// export function middleware(request: NextRequest) {
//   if (!request.cookies.has("admin_session")) {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }
// }

export const metadata = {
  title: "SplitEase Admin",
  description: "Dashboard Super-Administrateur de la plateforme SplitEase"
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-900 border-l border-slate-800 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
