import type { Metadata } from "next";
import Image from "next/image";
import { contact } from "@/lib/content/contact";
import { Reveal } from "@/components/reveal";
import { EyebrowPill } from "@/components/eyebrow-pill";
import { ContactForm } from "@/components/contact-form";
import { ConseilForm } from "@/components/conseil-form";
import { pageMetadata } from "@/lib/metadata";
import { cx } from "@/lib/cx";
import { PAGE_ACCENT_CLASSES } from "@/lib/page-accent";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact — devis vidéo & photo à Strasbourg",
  description:
    "Nils Bronner, cofondateur & directeur général. 91 route des Romains, 67200 Strasbourg. Réponse sous 24 h ouvrées.",
  languages: { fr: "/contact", en: "/en/contact", de: "/de/contact" },
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Reveal>
        <EyebrowPill>Contact</EyebrowPill>
        <h1 className="mt-4 text-2xl font-medium tracking-tight sm:text-4xl">
          Discutons de votre projet.
        </h1>
        <p className="mt-3 text-sm text-muted">
          Réponse sous 24 h ouvrées. Devis gratuit.
        </p>
        <a
          href="https://calendly.com/grub-studio/parlons-de-votre-projet?month=2026-09"
          target="_blank"
          rel="noopener noreferrer"
          className={cx(
            "group mt-5 inline-flex items-center gap-3 border px-4 py-2 text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:-translate-y-0.5",
            PAGE_ACCENT_CLASSES.pink.solid,
            PAGE_ACCENT_CLASSES.pink.hover
          )}
        >
          Réserver un appel avec Nils
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </Reveal>

      <div className="mt-10 grid gap-12 sm:grid-cols-[1fr_260px] sm:items-start">
        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.1}>
            <div className="group relative aspect-[4/5] w-full max-w-xs overflow-hidden border border-border">
              <Image
                src="/images/team/nils-bronner-profile.jpg"
                alt={contact.name}
                fill
                sizes="260px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                priority
              />
            </div>
            <a
              href="https://www.instagram.com/studio.schweycki"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-xs text-muted transition-colors hover:text-accent"
            >
              Photo : @studio.schweycki
            </a>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="text-sm font-medium">{contact.name}</p>
            <p className="text-sm text-muted">{contact.title}</p>
          </Reveal>

          <Reveal delay={0.24} className="space-y-1">
            <a
              href={contact.phoneHref}
              className="inline-block text-sm transition-colors hover:text-accent"
            >
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.emailPro}`}
              className="block text-sm transition-colors hover:text-accent"
            >
              {contact.emailPro}
            </a>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-sm text-muted">{contact.address}</p>
          </Reveal>

          <Reveal delay={0.36} className="border-t border-border pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {contact.coordinates.latitude} / {contact.coordinates.longitude}
            </p>
            <p className="mt-1 text-sm text-muted">
              {contact.coordinates.city}
            </p>
          </Reveal>
        </div>
      </div>

      <section id="conseil" className="mt-20 max-w-2xl scroll-mt-24 border-t border-border pt-12">
        <Reveal>
          <EyebrowPill>Gratuit</EyebrowPill>
          <h2 className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">
            Besoin d&rsquo;un avis plutôt que d&rsquo;un devis ?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Grub Conseil : un audit gratuit sur le sujet de votre choix.
            Quelques questions, une réponse personnalisée de Nils avec des
            recommandations concrètes. Sans engagement.
          </p>
        </Reveal>
        <Reveal delay={0.05} className="mt-8">
          <ConseilForm />
        </Reveal>
      </section>
    </div>
  );
}
