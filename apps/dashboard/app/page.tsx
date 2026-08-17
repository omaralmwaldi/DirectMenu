"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "../lib/auth-client";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  // Session lives on the API origin, so the guard runs client-side: an
  // unauthenticated visitor is bounced to the login screen.
  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  if (isPending || !session) {
    return <div className="grid min-h-screen place-items-center text-muted">Loading…</div>;
  }

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-border-subtle bg-surface-card px-6">
        <span className="font-display text-lg font-bold">DirectMenu</span>
        <button
          className="text-sm font-semibold text-primary"
          type="button"
          onClick={async () => {
            await signOut();
            router.replace("/login");
          }}
        >
          Sign out
        </button>
      </header>

      <main className="mx-auto max-w-[1140px] px-6 py-6">
        <h1 className="text-2xl font-bold">
          Welcome, {session.user.name}
        </h1>
        <div className="mt-6 rounded-card bg-surface-card p-12 text-center text-muted shadow-card">
          Your dashboard is empty — menus, branches, and orders land here soon.
        </div>
      </main>
    </>
  );
}
