import { redirect } from 'next/navigation';

export default function AdminRootPage() {
  // Rediriger immédiatement vers le dashboard
  redirect('/admin/dashboard');
}
