"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "../lib/auth-client";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type Restaurant = {
  id: string;
  name: string;
  vatRate: string;
  currency: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [restaurants, setRestaurants] = useState<Restaurant[] | null>(null);

  // Session lives on the API origin, so the guard runs client-side: an
  // unauthenticated visitor is bounced to the login screen.
  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  // Load the owner's restaurants once authenticated.
  useEffect(() => {
    if (!session) return;
    fetch(`${apiUrl}/api/restaurants`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : { restaurants: [] }))
      .then((body) => setRestaurants(body.restaurants ?? []))
      .catch(() => setRestaurants([]));
  }, [session]);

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

        {restaurants === null ? (
          <div className="mt-6 rounded-card bg-surface-card p-12 text-center text-muted shadow-card">
            Loading…
          </div>
        ) : restaurants.length === 0 ? (
          <div className="mt-6 flex flex-col items-center gap-4 rounded-card bg-surface-card p-12 text-center shadow-card">
            <p className="text-muted">
              No restaurant yet — create one to get started.
            </p>
            <Link
              href="/restaurant/new"
              className="h-12 rounded-input bg-primary px-6 leading-[3rem] font-semibold text-on-primary"
            >
              Create restaurant
            </Link>
          </div>
        ) : (
          <ul className="mt-6 flex flex-col gap-3">
            {restaurants.map((r) => (
              <li
                key={r.id}
                className="flex items-center justify-between rounded-card bg-surface-card p-6 shadow-card"
              >
                <span className="font-semibold">{r.name}</span>
                <span className="text-sm text-muted">
                  VAT {r.vatRate}% · {r.currency}
                </span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
