import { redirect } from 'next/navigation';
import { createServerSupabase } from '@/lib/supabase/server';

export default async function Home() {
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Get role and redirect
  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('auth_user_id', user.id)
    .single();

  const roleRoutes: Record<string, string> = {
    SE: '/se/home',
    SO: '/so/home',
    ADMIN: '/admin/overview',
    ASM: '/so/home',
    RSM: '/so/home',
    HEAD: '/admin/overview',
  };

  redirect(roleRoutes[profile?.role || 'SE'] || '/se/home');
}
