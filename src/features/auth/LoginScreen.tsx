import { useMemo, useState } from "react";
import type { FormEvent } from "react";

import type { CommanderPreview, RealmArchetype } from "../../game/types";
import type { LoginCredentials, LoginStatus } from "./types";

type LoginScreenProps = {
  realms: RealmArchetype[];
  onLogin: (credentials: LoginCredentials) => void;
};

const initialCredentials = (realmId: string): LoginCredentials => ({
  rulerName: "",
  password: "",
  realmId,
  rememberSession: true,
});

export function LoginScreen({ realms, onLogin }: LoginScreenProps) {
  const [credentials, setCredentials] = useState<LoginCredentials>(() =>
    initialCredentials(realms[0]?.id ?? ""),
  );
  const [status, setStatus] = useState<LoginStatus>("idle");

  const selectedRealm = useMemo(
    () => realms.find((realm) => realm.id === credentials.realmId) ?? realms[0],
    [credentials.realmId, realms],
  );

  const commanderPreview: CommanderPreview = {
    rulerName: credentials.rulerName || "Unnamed Regent",
    realmId: credentials.realmId,
    rememberSession: credentials.rememberSession,
  };

  function updateCredential<Key extends keyof LoginCredentials>(
    key: Key,
    value: LoginCredentials[Key],
  ) {
    setCredentials((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    window.setTimeout(() => {
      setStatus("authenticated");
      onLogin(credentials);
    }, 350);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b12] text-amber-50">
      <div className="kingdom-grid absolute inset-0 opacity-70" />
      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 lg:flex-row lg:items-center lg:gap-12 lg:px-10">
        <div className="flex-1 py-10 lg:py-0">
          <p className="mb-4 inline-flex rounded-full border border-amber-200/20 bg-amber-200/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
            Realmwright Command
          </p>
          <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white md:text-7xl">
            Forge alliances, raise armies, and outlast the age of crowns.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Begin from a single province and command the economy, diplomacy,
            espionage, and warfare of an expanding realm.
          </p>

          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {["Persistent world", "Turn strategy", "Realm economy"].map(
              (feature) => (
                <div
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  key={feature}
                >
                  <span className="text-sm font-semibold text-amber-200">
                    {feature}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="w-full max-w-xl pb-10 lg:pb-0">
          <div className="parchment-panel rounded-[2rem] p-6 sm:p-8">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                Secure gatehouse
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white">
                Enter your realm
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                This starter login captures the shape of a future account and
                commander session without depending on a backend yet.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="text-sm font-semibold text-amber-100">
                  Ruler name
                </span>
                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-300 focus:ring-4 focus:ring-amber-300/10"
                  minLength={2}
                  onChange={(event) =>
                    updateCredential("rulerName", event.target.value)
                  }
                  placeholder="Queen Aveline"
                  required
                  value={credentials.rulerName}
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-amber-100">
                  Passphrase
                </span>
                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-300 focus:ring-4 focus:ring-amber-300/10"
                  minLength={8}
                  onChange={(event) =>
                    updateCredential("password", event.target.value)
                  }
                  placeholder="At least 8 characters"
                  required
                  type="password"
                  value={credentials.password}
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-amber-100">
                  Starting realm
                </span>
                <select
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-amber-300 focus:ring-4 focus:ring-amber-300/10"
                  onChange={(event) =>
                    updateCredential("realmId", event.target.value)
                  }
                  value={credentials.realmId}
                >
                  {realms.map((realm) => (
                    <option key={realm.id} value={realm.id}>
                      {realm.name}
                    </option>
                  ))}
                </select>
              </label>

              {selectedRealm ? (
                <aside className="rounded-2xl border border-amber-200/10 bg-amber-200/[0.06] p-4">
                  <h3 className="font-semibold text-amber-100">
                    {selectedRealm.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {selectedRealm.motto}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedRealm.bonuses.map((bonus) => (
                      <span
                        className="rounded-full bg-slate-950/60 px-3 py-1 text-xs font-semibold text-amber-100"
                        key={bonus}
                      >
                        {bonus}
                      </span>
                    ))}
                  </div>
                </aside>
              ) : null}

              <label className="flex items-center gap-3 text-sm text-slate-300">
                <input
                  checked={credentials.rememberSession}
                  className="h-4 w-4 rounded border-white/20 bg-slate-950 accent-amber-300"
                  onChange={(event) =>
                    updateCredential("rememberSession", event.target.checked)
                  }
                  type="checkbox"
                />
                Keep this commander ready on this device.
              </label>

              <button
                className="w-full rounded-xl bg-amber-300 px-5 py-3 font-bold text-slate-950 shadow-lg shadow-amber-900/20 transition hover:bg-amber-200 focus:outline-none focus:ring-4 focus:ring-amber-300/30 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={status === "submitting"}
                type="submit"
              >
                {status === "submitting"
                  ? "Opening the gate..."
                  : "Enter the realm"}
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300">
              <span className="font-semibold text-amber-100">Preview:</span>{" "}
              {commanderPreview.rulerName} will muster under{" "}
              {selectedRealm?.name ?? "an unclaimed banner"}.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
