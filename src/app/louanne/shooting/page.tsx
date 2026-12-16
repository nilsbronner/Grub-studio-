import type { Metadata } from "next";
import { jsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { LandingClient } from "../_shared/LandingClient";

const PATH = "/louanne/shooting";
const TITLE = "Bon cadeau Noël : shooting photo pro à Strasbourg dès 144 € TTC | Grub Studio";
const DESCRIPTION =
  "Offrez (ou offrez-vous) un shooting photo au Grub Studio : portrait pro, 4 photos retouchées, 144 € TTC ; pack réseaux, 1 h, 30 photos retouchées, 490 € TTC au lieu de 540 € TTC. Bon cadeau valable toute l’année 2027.";
const IMAGE = `${siteUrl}${PATH}/media/bon-cadeau.jpg`;

// Campaign landing page (Meta Ads) — deliberately out of the main nav and
// sitemap, noindex: this is an ad destination, not a site page.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["shooting photo Strasbourg", "portrait corporate", "photo LinkedIn pro", "photographe entreprise", "Grub Studio"],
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
    name: "Shooting photo corporate en studio",
    serviceType: "Photo d’entreprise · Portrait",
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
      { "@type": "Offer", name: "Portrait pro, 4 photos retouchées", price: "144", priceCurrency: "EUR", url: `${siteUrl}${PATH}` },
      { "@type": "Offer", name: "Pack réseaux, 1 h, 30 photos retouchées", price: "490", priceCurrency: "EUR", url: `${siteUrl}${PATH}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Bon cadeau Noël Grub Studio",
    description: DESCRIPTION,
    thumbnailUrl: IMAGE,
    uploadDate: "2026-12-15",
    duration: "PT24S",
    contentUrl: `${siteUrl}${PATH}/media/bon-cadeau.mp4`,
    publisher: { "@type": "Organization", name: "Grub Studio" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Je ne suis pas à l’aise devant l’objectif.",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Personne ne l’est en arrivant. Le photographe dirige chaque pose et vous montre le résultat au fur et à mesure. Vous repartez surpris.",
        },
      },
      {
        "@type": "Question",
        name: "Combien de photos je reçois ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "4 avec le portrait pro, 30 avec le pack réseaux. Toutes retouchées, en formats web et haute définition.",
        },
      },
      {
        "@type": "Question",
        name: "Comment marche le bon cadeau ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vous l’achetez maintenant, la personne choisit sa date quand elle veut : le bon cadeau est valable toute l’année 2027.",
        },
      },
      {
        "@type": "Question",
        name: "Vous pouvez venir dans nos locaux ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, pour les équipes et les reportages, sur devis. Pour un portrait ou une série, le studio reste le plus rapide.",
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Grub Studio", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Photo d’entreprise · Portrait", item: `${siteUrl}${PATH}` },
    ],
  },
];

export default function LouanneShootingPage() {
  return (
    <div className="lp lp--shooting">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <LandingClient slug="louanne-shooting" />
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
              <span className="label acc">Bon cadeau Noël · Photo pro</span>
              <h1 id="h1">Plus original qu’une box. Plus utile qu’un pull moche.</h1>
              <p className="sub">
                Offrez (ou offrez-vous) un shooting photo au Grub Studio : portrait pro à 144 € TTC ou pack réseaux
                (1 h) à 490 € TTC au lieu de 540 €. Un photographe qui guide pose par pose, retouche incluse.
              </p>
              <div className="actions">
                <a
                  className="btn"
                  href="mailto:hello@le-grub.com?subject=Bon%20cadeau%20No%C3%ABl%20%E2%80%94%20Pack%20r%C3%A9seaux"
                  data-cta="gift"
                >
                  Offrir le pack réseaux (1 h) · 490 € TTC
                </a>
                <a className="ghost" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
                  Réserver directement
                </a>
              </div>
              <p className="with">
                <span className="dot" />
                Bon cadeau valable toute l’année 2027
              </p>
            </div>
            <div className="player">
              <video
                id="pub"
                src="/louanne/shooting/media/bon-cadeau.mp4"
                poster="/louanne/shooting/media/bon-cadeau.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                title="Bon cadeau Noël · 24 s"
                width={720}
                height={1280}
              />
              <button className="sound" id="sound" type="button" aria-pressed="false">
                Activer le son
              </button>
              <div className="cap">
                <span className="label">Bon cadeau Noël · 24 s</span>
              </div>
            </div>
          </section>

          <section className="block" aria-labelledby="h-cards">
            <div className="head">
              <span className="label acc">Au studio</span>
              <h2 id="h-cards">Ce qui se passe quand vous poussez la porte</h2>
            </div>
            <div className="cards" style={{ "--ratio": "4 / 5" } as React.CSSProperties}>
              <article className="card">
                <img
                  src="/louanne/shooting/media/shooting-portrait-1.jpg"
                  width={1200}
                  height={1500}
                  alt="Un portrait qui inspire confiance — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>Un portrait qui inspire confiance</h3>
                <p className="muted">
                  Lumière maîtrisée, fond au choix, retouche naturelle. Le genre de photo qui fait répondre à vos
                  messages.
                </p>
              </article>
              <article className="card">
                <img
                  src="/louanne/shooting/media/shooting-portrait-2.jpg"
                  width={1200}
                  height={1500}
                  alt="30 photos pour 3 mois de publications — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>30 photos pour 3 mois de publications</h3>
                <p className="muted">Portraits, gestes métier, détails : vous publiez sans jamais chercher de visuel.</p>
              </article>
              <article className="card">
                <img
                  src="/louanne/shooting/media/shooting-portrait-3.jpg"
                  width={1200}
                  height={1500}
                  alt="Dirigé pose par pose — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>Dirigé pose par pose</h3>
                <p className="muted">Vous n’avez rien à savoir faire. Le photographe vous place, vous voyez les images en direct.</p>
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
                <h3>On prépare</h3>
                <p className="muted">Un échange court : usage des photos, tenues, fond. Vous arrivez sans stress.</p>
              </div>
              <div className="step">
                <span className="n">02</span>
                <h3>On shoote</h3>
                <p className="muted">Une séance au studio (1 h pour le pack réseaux). Les 5 premières minutes sont timides, pas les suivantes.</p>
              </div>
              <div className="step">
                <span className="n">03</span>
                <h3>Vous recevez</h3>
                <p className="muted">Vous choisissez vos photos, on retouche, livraison web + HD sous 5 jours ouvrés.</p>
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
                <img
                  src="/louanne/shooting/media/shooting-portrait-1.jpg"
                  width={1200}
                  height={1500}
                  alt="Exemple de portrait pro — Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 340px"
                />
                <span className="label">Portrait pro</span>
                <span className="amt">144 € TTC</span>
                <p className="muted">Séance au studio, 4 photos retouchées, formats web et HD, livrées sous 5 jours ouvrés.</p>
                <a
                  className="ghost tier-cta"
                  href="mailto:hello@le-grub.com?subject=Bon%20cadeau%20No%C3%ABl%20%E2%80%94%20Portrait%20pro"
                  data-cta="gift"
                >
                  Offrir ce portrait · 144 € TTC
                </a>
              </div>
              <div className="tier featured">
                <span className="badge">Conseillé pour offrir</span>
                <img
                  src="/louanne/shooting/media/shooting-portrait-3.jpg"
                  width={1200}
                  height={1500}
                  alt="Exemple de pack réseaux — Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 340px"
                />
                <span className="label">Pack réseaux · Prix Noël</span>
                <span className="amt">
                  490 € TTC <small><s>540 €</s></small>
                </span>
                <p className="muted">1 h de shooting, 30 photos retouchées dans plusieurs ambiances lumineuses, pour vos réseaux, votre site et vos plaquettes.</p>
                <a
                  className="btn tier-cta"
                  href="mailto:hello@le-grub.com?subject=Bon%20cadeau%20No%C3%ABl%20%E2%80%94%20Pack%20r%C3%A9seaux"
                  data-cta="gift"
                >
                  Offrir ce pack (1 h) · 490 € TTC
                </a>
              </div>
            </div>
            <p className="muted" style={{ marginTop: 16 }}>Les deux offres existent en bon cadeau, valable toute l’année 2027.</p>
            <div className="trust">
              <div>
                <strong>Réponse sous 24 h</strong>
                <span className="muted">Par email, en attendant le lien de paiement en ligne</span>
              </div>
              <div>
                <strong>Valable toute l’année 2027</strong>
                <span className="muted">La personne choisit sa date quand elle veut</span>
              </div>
              <div>
                <strong>Studio à Strasbourg</strong>
                <span className="muted">91 route des Romains, Parc Gruber</span>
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
                <summary>Je ne suis pas à l’aise devant l’objectif.</summary>
                <p>
                  Personne ne l’est en arrivant. Le photographe dirige chaque pose et vous montre le résultat au
                  fur et à mesure. Vous repartez surpris.
                </p>
              </details>
              <details>
                <summary>Combien de photos je reçois ?</summary>
                <p>4 avec le portrait pro, 30 avec le pack réseaux. Toutes retouchées, en formats web et haute définition.</p>
              </details>
              <details>
                <summary>Comment marche le bon cadeau ?</summary>
                <p>Vous l’achetez maintenant, la personne choisit sa date quand elle veut : le bon cadeau est valable toute l’année 2027.</p>
              </details>
              <details>
                <summary>Vous pouvez venir dans nos locaux ?</summary>
                <p>Oui, pour les équipes et les reportages, sur devis. Pour un portrait ou une série, le studio reste le plus rapide.</p>
              </details>
            </div>
          </section>

          <section className="final" aria-labelledby="h-final">
            <h2 id="h-final">Vos nouvelles photos pro, pour une heure de votre agenda.</h2>
            <div className="actions">
              <a
                className="btn"
                href="mailto:hello@le-grub.com?subject=Bon%20cadeau%20No%C3%ABl%20%E2%80%94%20Pack%20r%C3%A9seaux"
                data-cta="gift"
              >
                Offrir le pack réseaux (1 h) · 490 € TTC
              </a>
              <a className="ghost" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
                Réserver directement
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
        <a
          className="btn"
          href="mailto:hello@le-grub.com?subject=Bon%20cadeau%20No%C3%ABl%20%E2%80%94%20Pack%20r%C3%A9seaux"
          data-cta="gift"
        >
          Offrir le pack réseaux (1 h) · 490 € TTC
        </a>
      </div>
    </div>
  );
}
