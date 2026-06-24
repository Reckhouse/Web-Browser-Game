import { useState } from "react";

import { LoginScreen } from "../features/auth/LoginScreen";
import type { LoginCredentials } from "../features/auth/types";
import { starterRealms } from "../game/data/starterRealms";

export function App() {
  const [commander, setCommander] = useState<LoginCredentials | null>(null);

  if (commander) {
    const realm = starterRealms.find((entry) => entry.id === commander.realmId);

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-amber-50">
        <section className="parchment-panel max-w-2xl rounded-[2rem] p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-200">
            Session established
          </p>
          <h1 className="mt-4 text-4xl font-black text-white">
            Welcome, {commander.rulerName}
          </h1>
          <p className="mt-4 text-slate-300">
            Your banner has been raised over{" "}
            <span className="font-semibold text-amber-100">
              {realm?.name ?? "the frontier"}
            </span>
            . The next architecture slice can replace this handoff with the
            command dashboard, account API, and persistent world state.
          </p>
          <button
            className="mt-8 rounded-xl border border-amber-200/30 px-5 py-3 font-semibold text-amber-100 transition hover:bg-amber-200/10"
            onClick={() => setCommander(null)}
            type="button"
          >
            Return to gatehouse
          </button>
        </section>
      </main>
    );
  }

  return <LoginScreen onLogin={setCommander} realms={starterRealms} />;
}
