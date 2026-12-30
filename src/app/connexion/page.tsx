import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { pageMetadata } from "@/lib/metadata";
import "./connexion.css";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/connexion",
    title: "Connexion — espace client, prestataire et équipe",
    description:
      "Accédez à Grub OS : suivi de vos projets, rendus et retours, selon votre compte.",
  }),
  robots: { index: false, follow: false },
};

/** Le logo de Grub OS (quatre barres), tracé ici pour ne dépendre d'aucun fichier. */
function LogoGrubOS() {
  return (
    <svg viewBox="0 0 220 245" aria-hidden="true">
      <rect x="40" y="8" width="76" height="44" rx="22" fill="#5035a9" />
      <rect x="40" y="68" width="177" height="44" rx="22" fill="#d73096" />
      <rect x="0" y="128" width="176" height="44" rx="22" fill="#fad02c" />
      <rect x="100" y="190" width="76" height="44" rx="22" fill="#57c2e7" />
    </svg>
  );
}

/**
 * Page de connexion à l'image de l'écran d'accès de Grub OS : même fond,
 * même logo, même carte. Elle s'affiche sans le menu ni le pied de page du
 * site (voir BARE_PREFIXES dans site-chrome.tsx).
 */
export default function ConnexionPage() {
  return (
    <main className="sas-grub">
      <section>
        <div className="logo-sas">
          <LogoGrubOS />
          Grub OS
        </div>
        <div className="motif-sas" aria-hidden="true">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="texte-sas">
          <strong>Le studio partagé</strong>
          <p>
            Retrouvez vos projets, vos vidéos et les derniers retours sur tous
            vos appareils.
          </p>
        </div>
        <Link href="/" className="retour-sas">
          <ArrowLeft />
          Retour au site Grub Studio
        </Link>
      </section>
      <LoginForm />
    </main>
  );
}
