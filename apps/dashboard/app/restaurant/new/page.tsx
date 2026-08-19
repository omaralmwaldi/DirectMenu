"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

const inputClass =
  "h-10 rounded-input border border-border-subtle bg-surface-card px-4 text-base outline-none focus:border-primary";

const labelClass = "text-xs font-semibold uppercase tracking-wider text-muted";

export default function NewRestaurantPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [vatRate, setVatRate] = useState("15");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await fetch(`${apiUrl}/api/restaurants`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, vatRate: Number(vatRate) }),
    });

    setLoading(false);

    if (res.status === 401) {
      router.replace("/login");
      return;
    }
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.error ?? "Something went wrong.");
      return;
    }

    // Restaurant created — back to the dashboard.
    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-[560px] px-6 py-10">
      <h1 className="text-2xl font-bold">Create your restaurant</h1>
      <p className="mt-1 mb-8 text-sm text-muted">
        Set your restaurant name and VAT rate. Currency is fixed to SAR.
      </p>

      {error && <p className="mb-4 text-sm text-error">{error}</p>}

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className={labelClass}>
            Restaurant name
          </label>
          <input
            id="name"
            type="text"
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="vatRate" className={labelClass}>
              VAT rate (%)
            </label>
            <input
              id="vatRate"
              type="number"
              min={0}
              max={100}
              step={0.01}
              className={inputClass}
              value={vatRate}
              onChange={(e) => setVatRate(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="currency" className={labelClass}>
              Currency
            </label>
            <input
              id="currency"
              type="text"
              className={`${inputClass} text-muted`}
              value="SAR"
              disabled
              readOnly
            />
          </div>
        </div>

        <button
          className="mt-2 h-14 rounded-input bg-primary text-base font-semibold text-on-primary disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating…" : "Create restaurant"}
        </button>
      </form>
    </div>
  );
}
