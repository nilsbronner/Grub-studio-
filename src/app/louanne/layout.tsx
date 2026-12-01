import "./_shared/landing.css";

/**
 * Shared shell for the 3 Louanne campaign landing pages. Loads Geist from
 * Google Fonts under its real family name (the site's own next/font/google
 * Geist is exposed only as a CSS variable with an obfuscated internal
 * family name, so the artifacts' stylesheet — which references the
 * literal "Geist" family — needs its own copy to actually render Geist
 * instead of silently falling back to Helvetica/Arial).
 */
export default function LouanneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
      />
      {children}
    </>
  );
}
