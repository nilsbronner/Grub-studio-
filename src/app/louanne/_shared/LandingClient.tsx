"use client";

import { useEffect } from "react";
import { trackPixel } from "@/lib/meta-pixel";

/**
 * Behaviour for the 3 Louanne campaign landing pages, lifted from the
 * approved artifacts' own inline <script> — minus the pixel-loading and
 * cookie-consent logic, which the site's existing MetaPixel component
 * (root layout) already provides with the real pixel ID and the real
 * consent banner. Keeping one consent UI, not two.
 */
export function LandingClient({ slug }: { slug: string }) {
  useEffect(() => {
    // Standard Meta events on the CTA buttons. (The booking link used to
    // get UTM params appended here for Calendly; the Google Calendar link
    // that replaced it takes no query parameters, so that passthrough is
    // gone — nothing to append it to.)
    const onClick = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const cta = el.getAttribute("data-cta");
      trackPixel(cta === "schedule" ? "Schedule" : "Contact", {
        content_name: slug,
      });
    };
    const ctas = document.querySelectorAll<HTMLElement>("[data-cta]");
    ctas.forEach((el) => el.addEventListener("click", onClick));

    // Hero video sound toggle (muted autoplay loop by default).
    const video = document.getElementById("pub") as HTMLVideoElement | null;
    const soundBtn = document.getElementById("sound") as HTMLButtonElement | null;
    const onSoundClick = () => {
      if (!video || !soundBtn) return;
      video.muted = !video.muted;
      soundBtn.setAttribute("aria-pressed", String(!video.muted));
      soundBtn.textContent = video.muted ? "Activer le son" : "Couper le son";
      if (!video.muted) video.currentTime = 0;
      video.play().catch(() => {});
    };
    soundBtn?.addEventListener("click", onSoundClick);
    video?.play().catch(() => {});

    return () => {
      ctas.forEach((el) => el.removeEventListener("click", onClick));
      soundBtn?.removeEventListener("click", onSoundClick);
    };
  }, [slug]);

  return null;
}
