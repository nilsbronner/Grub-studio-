import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { EyebrowPill } from "@/components/eyebrow-pill";
import { LoginForm } from "@/components/login-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/connexion",
    title: "Connexion — espace client, prestataire et équipe",
    description:
      "Accédez à Grub OS : suivi de vos projets, rendus et retours, selon votre compte.",
  }),
  robots: { index: false, follow: false },
};

const SPACES = [
  {
    name: "Client",
    body: "Vos projets, les versions à regarder et vos retours.",
  },
  {
    name: "Prestataire",
    body: "Les projets et les tâches qui vous sont confiés.",
  },
  {
    name: "Équipe",
    body: "Tout le studio : projets, clients, planning, régie.",
  },
];

export default function ConnexionPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Reveal>
        <EyebrowPill>Grub OS</EyebrowPill>
        <h1 className="mt-4 text-2xl font-medium tracking-tight sm:text-4xl">
          Connexion à votre espace.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted">
          Un seul formulaire pour tous les comptes. Une fois connecté, Grub OS
          s&rsquo;ouvre sur l&rsquo;espace qui correspond au vôtre.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-12 sm:grid-cols-[1fr_300px] sm:items-start">
        <Reveal delay={0.05} className="max-w-md">
          <LoginForm />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-5 border-t border-border pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            {SPACES.map((space) => (
              <li key={space.name}>
                <p className="font-mono text-xs uppercase tracking-[0.2em]">
                  {space.name}
                </p>
                <p className="mt-1 text-sm text-muted">{space.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <p className="mt-12 border-t border-border pt-6 text-sm text-muted">
          Pas encore de compte ? Les accès sont créés par le studio.{" "}
          <Link href="/contact" className="text-accent underline">
            Contactez-nous
          </Link>
          .
        </p>
      </Reveal>
    </div>
  );
}
