import { useState } from "react";
import { getLocalizedPath } from "./routes";
import { localizedUi } from "./localizedUi";

const STORAGE_KEY = "portfolio-cookie-consent";

function getInitialVisibility() {
  if (typeof window === "undefined") return true;
  return !window.localStorage.getItem(STORAGE_KEY);
}

export default function CookieConsentBanner({ language, page }) {
  const copy = localizedUi[language].cookie;
  const [isVisible, setIsVisible] = useState(getInitialVisibility);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!isVisible) return null;

  function buildPayload(consent) {
    return {
      consent,
      browserLanguage: typeof navigator === "undefined" ? "" : navigator.language,
      cookieEnabled: typeof navigator === "undefined" ? false : Boolean(navigator.cookieEnabled),
      language,
      page,
      referrer: typeof document === "undefined" ? "" : document.referrer,
      screen: typeof window === "undefined" ? "" : `${window.screen.width}x${window.screen.height}`,
      submittedAtClient: new Date().toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      url: typeof window === "undefined" ? "" : window.location.href,
      userAgent: typeof navigator === "undefined" ? "" : navigator.userAgent,
      viewport: typeof window === "undefined" ? "" : `${window.innerWidth}x${window.innerHeight}`,
    };
  }

  async function handleChoice(consent) {
    setHasError(false);
    setIsSubmitting(true);

    try {
      const { saveCookieConsent } = await import("./firebase");
      await saveCookieConsent(buildPayload(consent));
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, consent);
      }
      setIsVisible(false);
    } catch (error) {
      console.error("Cookie consent write failed:", error);
      setHasError(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <aside className="cookie-banner" aria-label={copy.label}>
      <div className="cookie-banner__inner" data-nosnippet="">
        <div className="cookie-banner__copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p>
            {copy.intro} <a href={getLocalizedPath("/privacy/", language)}>{copy.link}</a>
          </p>
        </div>

        <div className="cookie-banner__actions">
          <button
            type="button"
            className="button button--secondary"
            onClick={() => void handleChoice("declined")}
            disabled={isSubmitting}
          >
            {isSubmitting ? copy.saving : copy.decline}
          </button>
          <button
            type="button"
            className="button button--primary"
            onClick={() => void handleChoice("accepted")}
            disabled={isSubmitting}
          >
            {isSubmitting ? copy.saving : copy.accept}
          </button>
        </div>

        {hasError ? <p className="cookie-banner__feedback" role="alert">{copy.error}</p> : null}
      </div>
    </aside>
  );
}
