import type { Metadata } from "next";
import { jsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { LandingClient } from "../_shared/LandingClient";

const PATH = "/louanne/podcast";
const TITLE = "Studio podcast à Strasbourg : épisode monté dès 550 € HT | Grub Studio";
const DESCRIPTION =
  "Lancez votre podcast vidéo sans acheter de matériel : studio équipé à Strasbourg, opérateur, montage et 8 extraits pour vos réseaux. Studio seul 150 € HT, épisode monté dès 550 € HT.";
const IMAGE = `${siteUrl}${PATH}/media/podcast.jpg`;

// Campaign landing page (Meta Ads) — deliberately out of the main nav and
// sitemap, noindex: this is an ad destination, not a site page.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["studio podcast Strasbourg", "enregistrement podcast vidéo", "podcast entreprise", "Grub Studio"],
  alternates: { canonical: PATH },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Grub Studio",
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, width: 720, height: 1280 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Enregistrement de podcast vidéo en studio",
    serviceType: "Studio podcast · Strasbourg",
    areaServed: { "@type": "City", name: "Strasbourg" },
    provider: {
      "@type": "LocalBusiness",
      name: "Grub Studio (LE GRUB)",
      url: siteUrl,
      telephone: "+33648656620",
      email: "hello@le-grub.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "91 route des Romains, Parc Gruber",
        postalCode: "67200",
        addressLocality: "Strasbourg",
        addressCountry: "FR",
      },
    },
    url: `${siteUrl}${PATH}`,
    image: IMAGE,
    offers: [
      { "@type": "Offer", name: "Studio seul", price: "150", priceCurrency: "EUR", url: `${siteUrl}${PATH}` },
      { "@type": "Offer", name: "Épisode monté", price: "550", priceCurrency: "EUR", url: `${siteUrl}${PATH}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Lancez votre podcast vidéo sans acheter une seule caméra.",
    description: DESCRIPTION,
    thumbnailUrl: IMAGE,
    uploadDate: "2026-11-28",
    duration: "PT40S",
    contentUrl: `${siteUrl}${PATH}/media/podcast.mp4`,
    embedUrl: "https://player.vimeo.com/video/1250840413",
    publisher: { "@type": "Organization", name: "Grub Studio" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Je n’ai jamais fait de podcast, par où commencer ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Par le créneau de 30 min. On choisit ensemble le format et on vous guide sur le plateau. La plupart de nos clients enregistrent leur premier épisode ici.",
        },
      },
      {
        "@type": "Question",
        name: "Mon invité est à distance, c’est possible ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui. On l’intègre en visio avec un son propre et une image qui tient dans le montage.",
        },
      },
      {
        "@type": "Question",
        name: "Vous pouvez aussi diffuser pour moi ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui : publication sur vos chaînes et campagne Meta autour des extraits, sur devis.",
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Grub Studio", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Studio podcast · Strasbourg", item: `${siteUrl}${PATH}` },
    ],
  },
];

export default function LouannePodcastPage() {
  return (
    <div className="lp lp--podcast">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <LandingClient slug="louanne-podcast" />
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <div className="wrap">
        <header className="top">
          <a className="brand" href="https://studio.le-grub.com/" aria-label="Grub Studio, accueil">
            <svg viewBox="0 0 220 245" width="22" height="24" aria-hidden="true" focusable="false">
              <rect x="40" y="8" width="76" height="44" rx="22" fill="#5035a9" />
              <rect x="40" y="68" width="177" height="44" rx="22" fill="#d73096" />
              <rect x="0" y="128" width="176" height="44" rx="22" fill="#fad02c" />
              <rect x="100" y="190" width="76" height="44" rx="22" fill="#57c2e7" />
            </svg>
            <span>Grub Studio</span>
          </a>
          <a className="btn small" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
            Réserver un créneau
          </a>
        </header>

        <main id="main">
          <section className="hero" aria-labelledby="h1">
            <div className="copy">
              <span className="label acc">Studio podcast · Strasbourg</span>
              <h1 id="h1">Lancez votre podcast vidéo sans acheter une seule caméra.</h1>
              <p className="sub">
                Un plateau équipé à Strasbourg, un opérateur qui gère l’image et le son, un épisode monté livré
                sous 7 jours avec ses extraits pour vos réseaux.
              </p>
              <div className="actions">
                <a className="btn" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
                  Réserver mon créneau
                </a>
                <a className="ghost" href="https://studio.le-grub.com/contact" data-cta="contact">
                  Poser une question
                </a>
              </div>
              <p className="with">
                <span className="dot" />
                Avec Louanne, créatrice UGC · 30 min, sans engagement
              </p>
            </div>
            <div className="player">
              <video
                id="pub"
                src="/louanne/podcast/media/podcast.mp4"
                poster="/louanne/podcast/media/podcast.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                title="La pub avec Louanne · 40 s"
                width={720}
                height={1280}
              />
              <button className="sound" id="sound" type="button" aria-pressed="false">
                Activer le son
              </button>
              <div className="cap">
                <span className="label">La pub avec Louanne · 40 s</span>
                <a href="https://vimeo.com/1250840413" target="_blank" rel="noopener">
                  Voir sur Vimeo
                </a>
              </div>
            </div>
          </section>

          <section className="block" aria-labelledby="h-cards">
            <div className="head">
              <span className="label acc">Au studio</span>
              <h2 id="h-cards">Ce qui se passe quand vous poussez la porte</h2>
            </div>
            <div className="cards" style={{ "--ratio": "3 / 2" } as React.CSSProperties}>
              <article className="card">
                <img
                  src="/louanne/podcast/media/podcast-plateau.jpg"
                  width={1200}
                  height={800}
                  alt="4 caméras, 4 micros, zéro réglage — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>4 caméras, 4 micros, zéro réglage</h3>
                <p className="muted">Le plateau est prêt quand vous arrivez. Vous vous asseyez, on enregistre.</p>
              </article>
              <article className="card">
                <img
                  src="/louanne/podcast/media/podcast-camera.jpg"
                  width={1200}
                  height={800}
                  alt="Un épisode prêt à publier en 7 jours — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>Un épisode prêt à publier en 7 jours</h3>
                <p className="muted">
                  Montage, habillage, sous-titres : vous recevez un fichier pour YouTube et un pour Spotify.
                </p>
              </article>
              <article className="card">
                <img
                  src="/louanne/podcast/media/podcast-studio.jpg"
                  width={1200}
                  height={800}
                  alt="8 extraits verticaux par épisode — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>8 extraits verticaux par épisode</h3>
                <p className="muted">
                  Les meilleurs moments découpés pour Instagram, TikTok et LinkedIn. Un tournage, un mois de contenu.
                </p>
              </article>
            </div>
          </section>

          <section className="block" aria-labelledby="h-steps">
            <div className="head">
              <span className="label acc">Déroulé</span>
              <h2 id="h-steps">Trois temps, pas plus</h2>
            </div>
            <div className="steps">
              <div className="step">
                <span className="n">01</span>
                <h3>On cale votre format</h3>
                <p className="muted">30 min au téléphone : sujet, invités, durée, ton.</p>
              </div>
              <div className="step">
                <span className="n">02</span>
                <h3>Vous enregistrez</h3>
                <p className="muted">1 h sur le plateau. Vous ne pensez qu’à la conversation.</p>
              </div>
              <div className="step">
                <span className="n">03</span>
                <h3>Vous publiez</h3>
                <p className="muted">Épisode et extraits livrés sous 7 jours ouvrés, 2 allers-retours inclus.</p>
              </div>
            </div>
          </section>

          <section className="block" aria-labelledby="h-price">
            <div className="head">
              <span className="label acc">Tarifs</span>
              <h2 id="h-price">Prix affichés, sans surprise</h2>
            </div>
            <div className="tiers">
              <div className="tier">
                <span className="label">Studio seul</span>
                <span className="amt">
                  <small>DÈS</small>150 € HT
                </span>
                <p className="muted">2 h de plateau, caméras et micros installés. Vous repartez avec vos fichiers.</p>
              </div>
              <div className="tier">
                <span className="label">Épisode monté</span>
                <span className="amt">
                  <small>DÈS</small>550 € HT
                </span>
                <p className="muted">Opérateur, montage, sous-titres, 8 extraits verticaux. Prêt à publier.</p>
              </div>
            </div>
          </section>

          <section className="block" aria-labelledby="h-proof">
            <div className="head">
              <span className="label acc">Résultats mesurés</span>
              <h2 id="h-proof">Ce que nos contenus ont produit pour d’autres</h2>
            </div>
            <div className="proof">
              <div className="stat">
                <span className="num">350 000</span>
                <span className="unit">vues</span>
                <p className="muted">Holly’s Diner, ouverture</p>
              </div>
              <div className="stat">
                <span className="num">7 193</span>
                <span className="unit">leads</span>
                <p className="muted">MyFood, 8 interviews</p>
              </div>
              <div className="stat">
                <span className="num">0,70 €</span>
                <span className="unit">le clic</span>
                <p className="muted">Squarea, 15 témoignages en pub</p>
              </div>
            </div>
          </section>

          <section className="block" aria-labelledby="h-faq">
            <div className="head">
              <span className="label acc">Questions fréquentes</span>
              <h2 id="h-faq">Avant de réserver</h2>
            </div>
            <div className="faq">
              <details>
                <summary>Je n’ai jamais fait de podcast, par où commencer ?</summary>
                <p>
                  Par le créneau de 30 min. On choisit ensemble le format et on vous guide sur le plateau. La
                  plupart de nos clients enregistrent leur premier épisode ici.
                </p>
              </details>
              <details>
                <summary>Mon invité est à distance, c’est possible ?</summary>
                <p>Oui. On l’intègre en visio avec un son propre et une image qui tient dans le montage.</p>
              </details>
              <details>
                <summary>Vous pouvez aussi diffuser pour moi ?</summary>
                <p>Oui : publication sur vos chaînes et campagne Meta autour des extraits, sur devis.</p>
              </details>
            </div>
          </section>

          <section className="final" aria-labelledby="h-final">
            <h2 id="h-final">Votre premier épisode peut être enregistré la semaine prochaine.</h2>
            <div className="actions">
              <a className="btn" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
                Réserver mon créneau
              </a>
              <a className="ghost" href="https://studio.le-grub.com/contact" data-cta="contact">
                Écrire au studio
              </a>
            </div>
            <div className="contact">
              <a href="mailto:hello@le-grub.com">hello@le-grub.com</a>
              <a href="tel:+33648656620">06 48 65 66 20</a>
              <span>91 route des Romains, Parc Gruber, Strasbourg</span>
            </div>
          </section>
        </main>

        <footer>
          <span>© Grub Studio · LE GRUB SAS</span>
          <nav aria-label="Liens">
            <a href="https://studio.le-grub.com/travaux">Réalisations</a>
            <a href="https://studio.le-grub.com/services">Services</a>
            <a href="https://studio.le-grub.com/mentions-legales">Mentions légales</a>
            <a href="https://studio.le-grub.com/politique-de-confidentialite">Confidentialité</a>
          </nav>
        </footer>
      </div>
      <div className="sticky">
        <a className="btn" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
          Réserver mon créneau
        </a>
      </div>
    </div>
  );
}
