"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  AtSign,
  CircleHelp,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
} from "lucide-react";
import {
  GRUB_OS_AUTH_URL,
  GRUB_OS_PUBLISHABLE_KEY,
  GRUB_OS_URL,
} from "@/lib/grub-os";

type Status =
  | "idle"
  | "sending"
  | "refused"
  | "limited"
  | "unavailable"
  | "opening";

const sansAbonnement = () => () => {};

/**
 * Connexion à Grub OS depuis le site. Vérifie l'email et le mot de passe
 * auprès de Grub OS, puis y envoie le visiteur déjà connecté : la session
 * passe dans le fragment d'URL (jamais transmis à un serveur), que Grub OS
 * lit à l'arrivée. Ce que le compte peut voir est décidé par Grub OS.
 * Le formulaire reprend celui de Grub OS (styles dans app/connexion/connexion.css).
 */
export function LoginForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [visible, setVisible] = useState(false);
  // Faux tant que la page n'est pas interactive : le bouton reste alors inactif,
  // pour qu'un envoi trop rapide ne parte jamais par le formulaire brut du
  // navigateur (qui mettrait le mot de passe dans l'adresse de la page).
  const pret = useSyncExternalStore(
    sansAbonnement,
    () => true,
    () => false
  );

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
          email: String(data.get("identifiant") ?? "").trim(),
          password: String(data.get("mdp") ?? ""),
        }),
      });
      if (res.status === 429) {
        setStatus("limited");
        return;
      }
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
  const effacer = () => {
    if (status !== "idle" && !busy) setStatus("idle");
  };

  return (
    <form onSubmit={onSubmit} method="post" aria-busy={busy}>
      <div className="titre-sas">
        <small>Grub OS en ligne</small>
        <h1>Connexion</h1>
        <p>
          Utilisez votre compte Grub. Votre espace équipe, prestataire ou client
          s&rsquo;ouvre automatiquement.
        </p>
      </div>

      <div className="champ-sas">
        <label htmlFor="identifiant">Adresse e-mail</label>
        <div>
          <AtSign />
          <input
            id="identifiant"
            name="identifiant"
            type="email"
            required
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            maxLength={254}
            placeholder="vous@exemple.fr"
            onChange={effacer}
          />
        </div>
      </div>

      <div className="champ-sas">
        <label htmlFor="mdp">Mot de passe</label>
        <div>
          <KeyRound />
          <input
            id="mdp"
            name="mdp"
            type={visible ? "text" : "password"}
            required
            autoComplete="current-password"
            enterKeyHint="go"
            placeholder="Votre mot de passe"
            onChange={effacer}
          />
          <button
            type="button"
            className="voir-mdp"
            aria-label={`${visible ? "Masquer" : "Afficher"} le mot de passe`}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </div>

      {status === "refused" && (
        <p role="alert">
          Connexion refusée. Vérifiez votre adresse e-mail et votre mot de passe
          Grub.
        </p>
      )}
      {status === "limited" && (
        <p role="alert">
          Trop de tentatives. Patientez quelques minutes avant de réessayer.
        </p>
      )}
      {status === "unavailable" && (
        <p role="alert">
          Connexion momentanément indisponible. Réessayez, ou ouvrez{" "}
          <a href={GRUB_OS_URL}>Grub OS directement</a>.
        </p>
      )}

      <button type="submit" className="primaire" disabled={busy || !pret}>
        {status === "sending"
          ? "Connexion en cours…"
          : status === "opening"
            ? "Ouverture de Grub OS…"
            : "Se connecter"}
        {busy ? <LoaderCircle className="tourne" /> : <ArrowRight />}
      </button>

      <details>
        <summary>
          <CircleHelp />
          Besoin d&rsquo;aide pour vous connecter ?
        </summary>
        <p>
          Les accès sont créés par le studio. Si vous n&rsquo;avez pas de compte
          ou si vous avez oublié votre mot de passe,{" "}
          <Link href="/contact">contactez-nous</Link>.
        </p>
      </details>
    </form>
  );
}
