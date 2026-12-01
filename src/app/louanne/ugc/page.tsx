import type { Metadata } from "next";
import { jsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { LandingClient } from "../_shared/LandingClient";

const PATH = "/louanne/ugc";
const TITLE = "Vidéos UGC qui vendent, tournées en studio à Strasbourg | Grub Studio";
const DESCRIPTION =
  "Une créatrice UGC, un studio équipé, 3 à 5 vidéos verticales par session prêtes à passer en publicité Meta et TikTok. Script, tournage et montage inclus. Strasbourg.";
const IMAGE = `${siteUrl}${PATH}/media/ugc.jpg`;

// Campaign landing page (Meta Ads) — deliberately out of the main nav and
// sitemap, noindex: this is an ad destination, not a site page.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["vidéo UGC Strasbourg", "créatrice UGC", "publicité Meta vidéo", "contenu réseaux sociaux", "Grub Studio"],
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
    name: "Production de vidéos UGC en studio",
    serviceType: "Contenu réseaux · UGC",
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
    offers: [{ "@type": "Offer", name: "Studio seul", price: "150", priceCurrency: "EUR", url: `${siteUrl}${PATH}` }],
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Des vidéos UGC qui vendent, tournées en studio.",
    description: DESCRIPTION,
    thumbnailUrl: IMAGE,
    uploadDate: "2026-11-28",
    duration: "PT46S",
    contentUrl: `${siteUrl}${PATH}/media/ugc.mp4`,
    embedUrl: "https://player.vimeo.com/video/1250840410",
    publisher: { "@type": "Organization", name: "Grub Studio" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "De l’UGC en studio, ça reste authentique ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui. Ce qui fait vendre une vidéo UGC, c’est le ton et le script. Le studio apporte un son propre et une lumière qui met le produit en valeur.",
        },
      },
      {
        "@type": "Question",
        name: "Je dois apparaître dans les vidéos ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Non. Louanne ou une autre créatrice porte vos vidéos. Vous validez le script, c’est tout.",
        },
      },
      {
        "@type": "Question",
        name: "Vous lancez aussi les publicités ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui : création des pubs, pilotage Meta et reporting hebdomadaire, sur devis.",
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Grub Studio", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Contenu réseaux · UGC", item: `${siteUrl}${PATH}` },
    ],
  },
];

export default function LouanneUgcPage() {
  return (
    <div className="lp lp--ugc">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <LandingClient slug="louanne-ugc" />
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
              <span className="label acc">Contenu réseaux · UGC</span>
              <h1 id="h1">Des vidéos UGC qui vendent, tournées en studio.</h1>
              <p className="sub">
                Louanne écrit, joue et tourne vos vidéos produit. Vous recevez des formats verticaux prêts à
                passer en publicité, sans gérer un seul tournage.
              </p>
              <div className="actions">
                <a className="btn" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
                  Réserver ma session UGC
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
                src="/louanne/ugc/media/ugc.mp4"
                poster="/louanne/ugc/media/ugc.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                title="La pub avec Louanne · 46 s"
                width={720}
                height={1280}
              />
              <button className="sound" id="sound" type="button" aria-pressed="false">
                Activer le son
              </button>
              <div className="cap">
                <span className="label">La pub avec Louanne · 46 s</span>
                <a href="https://vimeo.com/1250840410" target="_blank" rel="noopener">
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
            <div className="cards" style={{ "--ratio": "4 / 5" } as React.CSSProperties}>
              <article className="card">
                <img
                  src="/louanne/ugc/media/ugc-produit.jpg"
                  width={1200}
                  height={1500}
                  alt="Votre produit sous la bonne lumière — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>Votre produit sous la bonne lumière</h3>
                <p className="muted">Packshot, macro, mise en situation : tourné en studio, pas sur un coin de table.</p>
              </article>
              <article className="card">
                <img
                  src="/louanne/ugc/media/ugc-createur.jpg"
                  width={1200}
                  height={1500}
                  alt="Une créatrice, pas une figurante — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>Une créatrice, pas une figurante</h3>
                <p className="muted">
                  Louanne teste votre produit et en parle à vos clients avec leurs mots. Tournée au studio, sur
                  fond de votre couleur.
                </p>
              </article>
              <article className="card">
                <img
                  src="/louanne/ugc/media/ugc-situation.jpg"
                  width={1200}
                  height={1500}
                  alt="3 à 5 vidéos par session — photo Grub Studio, Strasbourg"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 820px) 100vw, 360px"
                />
                <span className="tag" />
                <h3>3 à 5 vidéos par session</h3>
                <p className="muted">Plusieurs accroches, plusieurs fins : vous testez en pub et gardez ce qui convertit.</p>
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
                <h3>On écrit</h3>
                <p className="muted">30 min de brief : vos produits, vos clients, leurs objections. On livre les scripts sous 48 h.</p>
              </div>
              <div className="step">
                <span className="n">02</span>
                <h3>On tourne</h3>
                <p className="muted">Une demi-journée au studio, Louanne face caméra, vous validez sur place ou à distance.</p>
              </div>
              <div className="step">
                <span className="n">03</span>
                <h3>Vous diffusez</h3>
                <p className="muted">Vidéos montées et sous-titrées en 9 : 16 sous 7 jours ouvrés.</p>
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
                <span className="label">Session UGC</span>
                <span className="amt">
                  <small></small>sur devis
                </span>
                <p className="muted">Selon le nombre de vidéos et la créatrice. Devis sous 24 h après le brief.</p>
              </div>
              <div className="tier">
                <span className="label">Studio seul</span>
                <span className="amt">
                  <small>DÈS</small>150 € HT
                </span>
                <p className="muted">2 h de plateau équipé si vous tournez avec votre propre créateur.</p>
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
                <summary>De l’UGC en studio, ça reste authentique ?</summary>
                <p>
                  Oui. Ce qui fait vendre une vidéo UGC, c’est le ton et le script. Le studio apporte un son propre
                  et une lumière qui met le produit en valeur.
                </p>
              </details>
              <details>
                <summary>Je dois apparaître dans les vidéos ?</summary>
                <p>Non. Louanne ou une autre créatrice porte vos vidéos. Vous validez le script, c’est tout.</p>
              </details>
              <details>
                <summary>Vous lancez aussi les publicités ?</summary>
                <p>Oui : création des pubs, pilotage Meta et reporting hebdomadaire, sur devis.</p>
              </details>
            </div>
          </section>

          <section className="final" aria-labelledby="h-final">
            <h2 id="h-final">Une session de tournage. Un mois de publicités qui tournent.</h2>
            <div className="actions">
              <a className="btn" href="https://calendly.com/grub-studio/parlons-de-votre-projet" data-cta="schedule">
                Réserver ma session UGC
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
          Réserver ma session UGC
        </a>
      </div>
    </div>
  );
}
