import { supabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./LoginForm";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="container flex justify-center py-16">
      <div className="card w-full max-w-md">
        <h1 className="font-display text-[26px] font-extrabold">Talentegra admin</h1>
        <p className="mt-1 text-[14.5px] text-dim">For Talentegra staff with an admin or content editor role.</p>
        {error === "forbidden" && <p role="alert" className="mt-4 rounded-lg bg-accent/10 p-3 text-[14px] text-accent-dark">Your account doesn't have access to the CMS. Ask an admin to set your role.</p>}
        <div className="mt-6">{supabaseConfigured() ? <LoginForm /> : <p className="rounded-lg bg-bg p-4 text-[14.5px]">The CMS needs Supabase. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see README).</p>}</div>
      </div>
    </div>
  );
}
