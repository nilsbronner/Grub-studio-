"use client";

import { useState, type FormEvent } from "react";
import {
  GRUB_OS_AUTH_URL,
  GRUB_OS_PUBLISHABLE_KEY,
  GRUB_OS_URL,
} from "@/lib/grub-os";

type Status = "idle" | "sending" | "refused" | "unavailable" | "opening";

const INPUT_CLASS =
  "w-full border-b border-border bg-transparent py-2 text-sm outline-none transition-colors focus:border-accent";

/**
 * Connexion à Grub OS depuis le site. Vérifie l'email et le mot de passe
 * auprès de Grub OS, puis y envoie le visiteur déjà connecté : la session
 * passe dans le fragment d'URL (jamais transmis à un serveur), que Grub OS
 * lit à l'arrivée. Ce que le compte peut voir est décidé par Grub OS.
 */
export function LoginForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch(`${GRUB_OS_AUTH_URL}/token?grant_type=password`, {
        method: "POST",
        headers: {
          apikey: GRUB_OS_PUBLISHABLE_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: String(data.get("email") ?? "").trim(),
          password: String(data.get("password") ?? ""),
        }),
      });
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        setStatus("refused");
        return;
      }
      if (!res.ok) {
        setStatus("unavailable");
        return;
      }
      const session = await res.json();
      if (!session.access_token || !session.refresh_token) {
        setStatus("unavailable");
        return;
      }
      const fragment = new URLSearchParams({
        access_token: session.access_token,
        refresh_token: session.refresh_token,
        expires_in: String(session.expires_in ?? 3600),
        token_type: "bearer",
        type: "signin",
      });
      if (session.expires_at) {
        fragment.set("expires_at", String(session.expires_at));
      }
      setStatus("opening");
      window.location.assign(`${GRUB_OS_URL}/#${fragment.toString()}`);
    } catch {
      setStatus("unavailable");
    }
  }

  const busy = status === "sending" || status === "opening";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block">
        <span className="text-xs uppercase tracking-[0.15em] text-muted">
          Email
        </span>
        <input
          required
          name="email"
          type="email"
          autoComplete="username"
          className={`mt-1 ${INPUT_CLASS}`}
        />
      </label>
      <label className="block">
        <span className="text-xs uppercase tracking-[0.15em] text-muted">
          Mot de passe
        </span>
        <input
          required
          name="password"
          type="password"
          autoComplete="current-password"
          className={`mt-1 ${INPUT_CLASS}`}
        />
      </label>

      <button
        type="submit"
        disabled={busy}
        className="group flex items-center gap-3 border border-border px-5 py-3 text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:border-accent hover:text-accent disabled:opacity-50"
      >
        {status === "sending"
          ? "Connexion..."
          : status === "opening"
            ? "Ouverture de Grub OS..."
            : "Se connecter"}
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </button>

      <p aria-live="polite" className="min-h-5 text-sm text-muted">
        {status === "refused" &&
          "Email ou mot de passe incorrect. Vérifiez vos identifiants, ou demandez-les à votre contact chez Grub."}
        {status === "unavailable" && (
          <>
            Connexion momentanément indisponible. Réessayez, ou ouvrez{" "}
            <a href={GRUB_OS_URL} className="text-accent underline">
              Grub OS directement
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
