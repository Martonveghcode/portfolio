import { Fragment, startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import ContributionHeatmap from "./ContributionHeatmap";
import ContactPanel from "./ContactPanel";
import { EXPERIENCE_CONTENT, PROJECTS_CONTENT } from "./content";
import CookieConsentBanner from "./CookieConsentBanner";
import PortfolioSnapshot from "./PortfolioSnapshot";
import { WHO_AM_I_CONTENT } from "./WHO_AM_I_CONTENT";
import heatmapConfig from "./heatmap";
import { getLocalizedCaseStudy, getLocalizedCaseStudyIntro } from "./caseStudyTranslations";
import { GALLERY_IMAGE_SIZES, PROJECT_CARD_IMAGE_SIZES, getProjectImage } from "./projectMedia";
import { PRIMARY_PAGE_PATHS, applyRouteMetadata, getLocalizedPath, getRouteLanguageLinks, getRouteSeoContent, getRuntimeSiteUrl, normalizePath, resolveRoute } from "./seo";
import { CV_LINKS, LANGUAGE_OPTIONS, PAGES, PROFILE, translations } from "./siteData";

const PROJECT_DISPLAY_ORDER = ["dartvision", "ti-nspire-cxii-custom-keyboard-remap", "handwriting-pipeline", "chess-anki-maker", "macro-recorder-plus", "marvella-design", "habitro", "calendar"];
const PROJECT_DISPLAY_RANK = new Map(PROJECT_DISPLAY_ORDER.map((id, index) => [id, index]));
const CASE_STUDY_PATHS = {
  dartvision: "/projects/dartvision/",
  "ti-nspire-cxii-custom-keyboard-remap": "/projects/ti-nspire-keyboard-remap/",
  "chess-anki-maker": "/projects/chess-anki-maker/",
  "macro-recorder-plus": "/projects/macro-recorder-plus/",
  "marvella-design": "/projects/marvella-design/",
  calendar: "/projects/homework-calendar/",
  "handwriting-pipeline": "/projects/handwriting-formatting-pipeline/",
  habitro: "/projects/habitro/",
};
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;
const DEFAULT_HEATMAP_RANGE_DAYS = 365;
const INDUSTRY_CONTRIBUTIONS = [
  {
    name: "Microsoft",
    href: "https://www.microsoft.com/",
    logo: "/company-logos/microsoft.svg",
    width: 238,
    height: 54,
    logoWidth: "clamp(136px, 19.8vw, 189px)",
  },
  {
    name: "Uber",
    href: "https://www.uber.com/",
    logo: "/company-logos/uber.svg",
    width: 96,
    height: 34,
    logoWidth: "clamp(90px, 11vw, 106px)",
  },
  {
    name: "Airbnb",
    href: "https://www.airbnb.com/",
    logo: "/company-logos/airbnb.svg",
    width: 54,
    height: 54,
    logoWidth: "clamp(55px, 6.6vw, 64px)",
  },
  {
    name: "Apple",
    href: "https://www.apple.com/",
    logo: "/company-logos/apple.svg",
    width: 54,
    height: 54,
    logoWidth: "clamp(48px, 6.6vw, 59px)",
  },
  {
    name: "NVIDIA",
    href: "https://www.nvidia.com/",
    logo: "/company-logos/nvidia.svg",
    width: 54,
    height: 54,
    logoWidth: "clamp(57px, 7.7vw, 70px)",
  },
  {
    name: "JetBrains",
    href: "https://www.jetbrains.com/",
    logo: "/company-logos/jetbrains.svg",
    width: 54,
    height: 54,
    logoWidth: "clamp(51px, 6.6vw, 64px)",
  },
];

function getRollingHeatmapStartDate(maxDate, dayCount = DEFAULT_HEATMAP_RANGE_DAYS) {
  const startDate = new Date(maxDate);
  startDate.setHours(0, 0, 0, 0);
  startDate.setDate(startDate.getDate() - Math.max(0, dayCount - 1));
  return startDate;
}

function useSlidingIndicator(activeKey) {
  const containerRef = useRef(null);
  const [indicator, setIndicator] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    visible: false,
  });

  useLayoutEffect(() => {
    const container = containerRef.current;
    const activeItem = container?.querySelector(`[data-slide-key="${activeKey}"]`);

    if (!container || !activeItem) return undefined;

    const updateIndicator = () => {
      setIndicator({
        x: activeItem.offsetLeft,
        y: activeItem.offsetTop,
        width: activeItem.offsetWidth,
        height: activeItem.offsetHeight,
        visible: true,
      });
    };

    updateIndicator();

    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(container);
    container.querySelectorAll("[data-slide-key]").forEach((item) => resizeObserver.observe(item));

    return () => resizeObserver.disconnect();
  }, [activeKey]);

  return { containerRef, indicator };
}

function SlidingIndicator({ className, indicator }) {
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        width: `${indicator.width}px`,
        height: `${indicator.height}px`,
        opacity: indicator.visible ? 1 : 0,
        transform: `translate(${indicator.x}px, ${indicator.y}px)`,
      }}
    />
  );
}

function LanguageSwitch({ language, languageLinks, onLanguageChange, label }) {
  const activeLanguageIndex = LANGUAGE_OPTIONS.findIndex((option) => option.code === language);

  return (
    <div
      className="language-switch"
      aria-label={label}
      role="group"
      data-language-index={Math.max(0, activeLanguageIndex)}
    >
      <span className="language-switch__indicator" aria-hidden="true" />
      {LANGUAGE_OPTIONS.map(({ code, label: shortLabel, name }) => {
        const link = languageLinks.find((option) => option.code === code);
        const isActive = language === code;
        const className = `language-chip ${isActive ? "language-chip--active" : ""}`;

        if (!link) {
          return (
            <button type="button" key={code} className={className} aria-label={name} aria-pressed={isActive} onClick={() => onLanguageChange(code)}>
              {shortLabel}
            </button>
          );
        }

        return (
          <a
            key={code}
            className={className}
            href={link.href}
            hrefLang={code}
            lang={code}
            aria-label={name}
            aria-current={isActive ? "page" : undefined}
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onLanguageChange(code);
            }}
          >
            {shortLabel}
          </a>
        );
      })}
    </div>
  );
}

function MobileLanguageSelect({ language, onLanguageChange, label }) {
  return (
    <label className="mobile-language-select">
      <span className="sr-only">{label}</span>
      <select
        value={language}
        aria-label={label}
        onChange={(event) => onLanguageChange(event.target.value)}
      >
        {LANGUAGE_OPTIONS.map((option) => (
          <option value={option.code} key={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function PrimaryNavigation({ page, copy, label, language, onNavigate, onOpenContactPanel, isMobile }) {
  const { containerRef, indicator } = useSlidingIndicator(page);

  function handleClick(event, nextPage) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(nextPage);
  }

  return (
    <nav
      className={isMobile ? "site-nav__mobile-links" : "site-nav__links"}
      aria-label={label}
      ref={containerRef}
    >
      <SlidingIndicator className="site-nav__indicator" indicator={indicator} />
      {PAGES.map((key) => (
        <a
          href={getLocalizedPath(PRIMARY_PAGE_PATHS[key] ?? "/", language)}
          key={key}
          data-slide-key={key}
          className={`nav-tab ${page === key ? "nav-tab--active" : ""}`}
          aria-current={page === key ? "page" : undefined}
          onClick={(event) => handleClick(event, key)}
        >
          {copy.nav[key]}
        </a>
      ))}
      {!isMobile ? (
        <button type="button" className="nav-tab nav-tab--contact" onClick={onOpenContactPanel}>
          {copy.getInTouch}
        </button>
      ) : null}
    </nav>
  );
}

function SiteNav({ page, onNavigate, onOpenContactPanel, language, languageLinks, onLanguageChange, theme, onToggleTheme, cvLink, copy, isMobile, backgroundAnimationsPaused, onToggleBackgroundAnimations }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const ui = copy.ui ?? translations.en.ui;

  function handleMobileNavigate(nextPage) {
    onNavigate(nextPage);
    setIsMobileMenuOpen(false);
  }

  function handleMobileContactOpen() {
    onOpenContactPanel();
    setIsMobileMenuOpen(false);
  }

  if (isMobile) {
    return (
      <header className="site-nav site-nav--mobile">
        <div className={`site-nav__inner site-nav__inner--mobile ${isMobileMenuOpen ? "is-open" : ""}`}>
          <div className="site-nav__mobile-toolbar">
            {isMobileMenuOpen ? (
              <div className="site-nav__mobile-preferences">
                <MobileLanguageSelect language={language} onLanguageChange={onLanguageChange} label={ui.languageLabel} />
                <button
                  type="button"
                  className="nav-action background-animation-toggle"
                  aria-pressed={backgroundAnimationsPaused}
                  onClick={onToggleBackgroundAnimations}
                >
                  {backgroundAnimationsPaused ? "Enable animations" : "Reduce animations"}
                </button>
              </div>
            ) : null}
            <button
              type="button"
              className="nav-action site-nav__menu-toggle"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setIsMobileMenuOpen((current) => !current)}
            >
              {isMobileMenuOpen ? ui.close : ui.menu}
            </button>
          </div>

          <div
            id="mobile-nav-panel"
            className={`site-nav__mobile-panel ${isMobileMenuOpen ? "is-open" : ""}`}
          >
            <PrimaryNavigation
              page={page}
              copy={copy}
              language={language}
              label={ui.primaryNavLabel}
              onNavigate={handleMobileNavigate}
              isMobile
            />

            <button type="button" className="nav-action site-nav__mobile-contact" onClick={handleMobileContactOpen}>
              {copy.getInTouch}
            </button>

            <div className="site-nav__mobile-actions">
              <a className="nav-action" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="nav-action" href={GMAIL_COMPOSE_URL} target="_blank" rel="noreferrer">
                Gmail
              </a>
              <a className="nav-action" href={cvLink} target="_blank" rel="noreferrer">
                CV
              </a>
              <button type="button" className="theme-toggle" onClick={onToggleTheme} aria-label={ui.themeToggleLabel}>
                {theme === "dark" ? ui.themeDark : ui.themeLight}
              </button>
            </div>

          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="site-nav">
      <div className="site-nav__inner">

        <PrimaryNavigation
          page={page}
          copy={copy}
          language={language}
          label={ui.primaryNavLabel}
          onNavigate={onNavigate}
          onOpenContactPanel={onOpenContactPanel}
          isMobile={false}
        />

        <div className="site-nav__actions">
          <a className="nav-action" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="nav-action" href={GMAIL_COMPOSE_URL} target="_blank" rel="noreferrer">
            Gmail
          </a>
          <a className="nav-action" href={cvLink} target="_blank" rel="noreferrer">
            CV
          </a>
          <button type="button" className="theme-toggle" onClick={onToggleTheme} aria-label={ui.themeToggleLabel}>
            {theme === "dark" ? ui.themeDark : ui.themeLight}
          </button>
          <LanguageSwitch language={language} languageLinks={languageLinks} onLanguageChange={onLanguageChange} label={ui.languageLabel} />
        </div>
      </div>
    </header>
  );
}

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="section-header">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      {action ? <div className="section-header__action">{action}</div> : null}
    </div>
  );
}

function VideoWatchPage({ route, copy }) {
  const { heading, paragraphs, links } = getRouteSeoContent(route);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updatePlayback({ matches }) {
      video.autoplay = !matches;
      if (matches) video.pause();
      else video.play().catch(() => {});
    }

    updatePlayback(reducedMotion);
    reducedMotion.addEventListener("change", updatePlayback);
    return () => reducedMotion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <main className="site-main route-page watch-page">
      <header className="page-intro watch-page__intro">
        <h1>{heading}</h1>
      </header>
      <video
        ref={videoRef}
        controls
        loop
        muted
        playsInline
        preload="metadata"
        poster={route.image}
        width={route.video.width}
        height={route.video.height}
        aria-label={heading}
      >
        <source src={route.video.src} type="video/mp4" />
      </video>
      <div className="route-page__copy">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <RelatedRouteLinks links={links} heading={copy.ui.relatedPages} />
    </main>
  );
}

function ProjectCard({ project, copy, compact = false }) {
  const image = getProjectImage(project.image.src);
  return (
    <article className={`project-card ${compact ? "project-card--compact" : ""}`}>
      <div className={`project-media ${project.image?.src ? "" : "project-media--empty"} ${project.image?.fit === "contain" ? "project-media--contain" : ""}`}>
        {project.image.src ? (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.srcSet ? PROJECT_CARD_IMAGE_SIZES : undefined}
            alt={project.image.alt || project.title}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        ) : (
          <div className="project-media__fallback">
            <span className="eyebrow">{project.tech[0] ?? copy.projectsTitle}</span>
            <strong>{project.title}</strong>
          </div>
        )}
      </div>

      <div className="project-card__body">
        <div className="card-copy">
          <h3>{project.title}</h3>
          <p className="muted">{project.summary}</p>
        </div>

        <div className="card-actions">
          {project.caseStudyPath ? (
            <a className="inline-link" href={project.caseStudyPath} aria-label={`${copy.caseStudy.label === "Case study" ? "Info" : copy.caseStudy.label}: ${project.title}`}>
              {copy.caseStudy.label === "Case study" ? "Info" : copy.caseStudy.label}
            </a>
          ) : null}
          {project.image.demoPath ? (
            <a className="inline-link" href={project.image.demoPath} hrefLang="en">{copy.ui.watchDemo}</a>
          ) : null}
          {project.links.live ? (
            <a className="inline-link" href={project.links.live} target="_blank" rel="noreferrer">
              {copy.links.live}
            </a>
          ) : null}
          {project.links.github ? (
            <a className="inline-link" href={project.links.github} target="_blank" rel="noreferrer">
              {copy.links.github}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function ExperienceTimeline({ items, compact = false }) {
  return (
    <div className={`timeline ${compact ? "timeline--compact" : ""}`}>
      {items.map((item) => (
        <article key={item.id} className="timeline-item">
          <span className="timeline-item__period">{item.period}</span>
          <div className="timeline-item__card">
            <h3>{item.title}</h3>
            <p className="muted">{item.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function MediaCard({ item, detailKey, mediaOrientation = "portrait" }) {
  const detail = item[detailKey];
  const imageSizes = mediaOrientation === "landscape"
    ? "(max-width: 760px) 100vw, 520px"
    : "(max-width: 760px) 100vw, 320px";

  return (
    <article className="book-card">
      <div className={`book-card__cover ${mediaOrientation === "landscape" ? "book-card__cover--landscape" : ""}`}>
        {item.cover?.src ? (
          <img
            src={item.cover.src}
            srcSet={item.cover.srcSet}
            sizes={imageSizes}
            alt={item.cover.alt || item.title}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        ) : (
          <div className="book-card__fallback">{item.title}</div>
        )}
      </div>
      <div className="book-card__body">
        <p className="eyebrow">#{item.rank}</p>
        <h3>{item.title}</h3>
        {item.subtitle ? <p className="small muted">{item.subtitle}</p> : null}
        {detail ? <p className="muted">{detail}</p> : null}
      </div>
    </article>
  );
}

function FavoriteCollectionAccordion({ title, items, detailKey, mediaOrientation = "portrait" }) {
  const previewItems = items.slice(0, 3);
  const [isOpen, setIsOpen] = useState(false);
  const bodyRef = useRef(null);
  const frameRef = useRef(0);
  const isLandscape = mediaOrientation === "landscape";
  const previewSizes = isLandscape
    ? "(max-width: 520px) 100vw, (max-width: 760px) 33vw, 280px"
    : "(max-width: 520px) 100vw, (max-width: 760px) 33vw, 220px";

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function toggleCollection() {
    cancelAnimationFrame(frameRef.current);
    const body = bodyRef.current;
    const nextOpen = !isOpen;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      body.style.height = "";
      body.removeAttribute("data-resizing");
      flushSync(() => setIsOpen(nextOpen));
      return;
    }

    const startHeight = body.getBoundingClientRect().height;
    body.style.height = `${startHeight}px`;
    body.setAttribute("data-resizing", "");
    const startScroll = window.scrollY;
    const scrollRoot = document.scrollingElement;

    flushSync(() => setIsOpen(nextOpen));

    const endHeight = body.querySelector(":scope > :not([hidden])").getBoundingClientRect().height;
    const endScroll = Math.min(startScroll, Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight + endHeight - startHeight));
    const scrollDistance = startScroll - endScroll;
    const duration = Math.min(840, Math.max(380, scrollDistance * 2.35));
    let keepScrollInBounds = scrollDistance > 0;
    let lastScroll = startScroll;
    const started = performance.now();

    function resize(now) {
      const progress = Math.max(0, Math.min(1, (now - started) / duration));
      const eased = progress * progress * (3 - 2 * progress);
      keepScrollInBounds &&= Math.abs(window.scrollY - lastScroll) <= 1;
      body.style.height = `${startHeight + (endHeight - startHeight) * eased}px`;

      // Move toward the final scroll limit alongside the collapse at the bottom of the page.
      if (keepScrollInBounds) {
        window.scrollTo({ top: startScroll - scrollDistance * eased, behavior: "instant" });
        lastScroll = window.scrollY;
      }

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(resize);
      } else {
        body.style.height = "";
        body.removeAttribute("data-resizing");
      }
    }

    frameRef.current = requestAnimationFrame(resize);
  }

  return (
    <section className={`favorite-books-module favorite-books-module--collection ${isOpen ? "is-open" : ""} ${isLandscape ? "favorite-books-module--landscape" : ""}`}>
      <button
        type="button"
        className="favorite-books-module__summary"
        aria-expanded={isOpen}
        onClick={toggleCollection}
      >
        <div className="favorite-books-module__header">
          <h2>{title}</h2>
        </div>
      </button>

      <div className="favorite-books-module__body" ref={bodyRef}>
        <div className="favorite-books-module__view" hidden={isOpen} aria-hidden="true">
          <div className="favorite-books-module__preview">
            {previewItems.map((item) => (
              <div key={item.id} className={`favorite-books-module__preview-frame ${isLandscape ? "favorite-books-module__preview-frame--landscape" : ""}`}>
                {item.cover?.src ? (
                  <img
                    src={item.cover.src}
                    srcSet={item.cover.srcSet}
                    sizes={previewSizes}
                    alt={item.cover.alt || item.title}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                ) : (
                  <div className="book-card__fallback">{item.title}</div>
                )}
                <span className="favorite-books-module__preview-rank">#{item.rank}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="favorite-books-module__view" hidden={!isOpen}>
          <div className={`books-grid books-grid--favorite ${mediaOrientation === "landscape" ? "books-grid--landscape" : ""}`}>
            {items.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                detailKey={detailKey}
                mediaOrientation={mediaOrientation}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileTextAccordion({ title, paragraphs, quote, quoteSource, isOpen, onToggle }) {
  return (
    <section className={`favorite-books-module favorite-books-module--text ${isOpen ? "is-open" : ""}`}>
      <button
        type="button"
        className="favorite-books-module__summary favorite-books-module__summary--text"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <div className="favorite-books-module__header">
          <h3>{title}</h3>
        </div>
      </button>

      <div className="favorite-books-module__content favorite-books-module__content--text">
        <div className="favorite-books-module__inner favorite-books-module__inner--text">
          <div className="prose-card__accordion-copy">
            {paragraphs.map((paragraph, index) => (
              <Fragment key={`profile-story-${index}`}>
                <p className="muted">{paragraph}</p>
                {quote && index === 0 ? (
                  <blockquote className="prose-card__quote">
                    <p>{quote}</p>
                    {quoteSource ? <cite>{quoteSource}</cite> : null}
                  </blockquote>
                ) : null}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AppBackground({ paused }) {
  return (
    <div className={`app-background ${paused ? "app-background--paused" : ""}`} aria-hidden="true">
      <div className="app-background__container">
        <div className="app-background__grain" />
      </div>
    </div>
  );
}

function IndustryContributions() {
  return (
    <section className="industry-contributions" aria-labelledby="industry-contributions-title">
      <h2 id="industry-contributions-title" className="industry-contributions__title">
        Contributor to industry leading projects for
      </h2>
      <div className="industry-contributions__logo-line" aria-label="Industry leading project logos">
        {INDUSTRY_CONTRIBUTIONS.map((company) => (
          <a
            className="industry-contributions__logo-link"
            href={company.href}
            target="_blank"
            rel="noreferrer"
            aria-label={company.name}
            style={{ "--logo-width": company.logoWidth }}
            key={company.name}
          >
            <img src={company.logo} alt={company.name} width={company.width} height={company.height} loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
    </section>
  );
}

function HomePage({ copy, heatmapProps }) {
  return (
    <main className="site-main site-main--home">
      <section className="hero">
        <div className="hero-card">
          <p className="eyebrow">{copy.heroTagline}</p>
          <h1>{PROFILE.name}</h1>
          <p className="hero-description">{copy.aboutBlurb}</p>
        </div>

        <div className="hero-photo">
          <img src="/hero-mountain.webp" width="1200" height="1600" alt="Hiker beside prayer flags in front of snow-covered mountains" />
        </div>

        <div className="hero-rail">
          <article className="surface-card heatmap-card">
            <ContributionHeatmap
              {...heatmapProps}
              username={PROFILE.githubHandle}
              cellSize={16}
              minCellSize={10}
              fitToWidth
            />
          </article>
          <IndustryContributions />
        </div>
      </section>
    </main>
  );
}

function ProjectsPage({ copy, projects, language }) {
  return (
    <main className="site-main">
      <h1 className="sr-only">{copy.projectsTitle}</h1>

      <div className="project-grid project-grid--full">
        {projects.map((project) => (
          <Fragment key={project.id}>
            <ProjectCard project={project} copy={copy} />
            {project.id === "chess-anki-maker" && <PortfolioSnapshot language={language} />}
          </Fragment>
        ))}
      </div>
    </main>
  );
}

function ExperiencePage({ copy, experience }) {
  return (
    <main className="site-main site-main--reading">
      <section className="page-intro"><h1>{copy.experienceTitle}</h1></section>
      <ExperienceTimeline items={experience} />
    </main>
  );
}

function WhoAmIPage({ copy, whoAmI }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showProfileImage, setShowProfileImage] = useState(true);
  const hideProfileImageTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (hideProfileImageTimeoutRef.current) {
        window.clearTimeout(hideProfileImageTimeoutRef.current);
      }
    };
  }, []);

  function handleProfileToggle() {
    if (hideProfileImageTimeoutRef.current) {
      window.clearTimeout(hideProfileImageTimeoutRef.current);
      hideProfileImageTimeoutRef.current = null;
    }

    if (isProfileOpen) {
      setIsProfileOpen(false);
      hideProfileImageTimeoutRef.current = window.setTimeout(() => {
        setShowProfileImage(true);
        hideProfileImageTimeoutRef.current = null;
      }, 220);
      return;
    }

    setIsProfileOpen(true);
    hideProfileImageTimeoutRef.current = window.setTimeout(() => {
      setShowProfileImage(false);
      hideProfileImageTimeoutRef.current = null;
    }, 90);
  }

  return (
    <main className="site-main">
      <section className="page-intro"><h1>{copy.whoAmITitle}</h1></section>
      <section className={`whoami-grid ${isProfileOpen ? "whoami-grid--profile-open" : ""}`}>
        <article className={`surface-card prose-card ${isProfileOpen ? "prose-card--profile-open" : ""}`}>
          <div className="prose-card__body">
            <div className="prose-card__content">
              <SectionHeader title={copy.aboutTitle} />
              <ProfileTextAccordion
                title={whoAmI.bioAccordionTitle}
                paragraphs={whoAmI.bioParagraphs}
                quote={whoAmI.bioQuote}
                quoteSource={whoAmI.bioQuoteSource}
                isOpen={isProfileOpen}
                onToggle={handleProfileToggle}
              />
            </div>
            {showProfileImage ? (
              <div className="prose-card__media-shell">
                <div className="prose-media">
                  <img
                    src={PROFILE.profileImage}
                    alt="Portrait of Marton Vegh"
                    width="748"
                    height="1625"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </article>
        <article className="surface-card achievement-card">
          <SectionHeader title={copy.sportsAchievementsTitle} />
          <div className="achievement-media">
            <img
              src={PROFILE.sportsImage}
              alt="Canoe sprint"
              width="1200"
              height="1600"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          </div>
          <ul className="achievement-list">
            {whoAmI.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
          </ul>
        </article>
      </section>
      <section className="content-section">
        <FavoriteCollectionAccordion
          title={copy.favoriteBooksTitle}
          items={whoAmI.favoriteBooks}
          detailKey="note"
        />
      </section>
      <section className="content-section">
        <FavoriteCollectionAccordion
          title={copy.favoritePaintingsTitle}
          items={whoAmI.favoritePaintings}
          detailKey="note"
          mediaOrientation="landscape"
        />
      </section>
    </main>
  );
}

const ROUTE_TYPE_LABELS = {
  service: "Portfolio focus",
  collection: "Projects",
  "case-study": "Case study",
  profile: "Profile",
  webpage: "Site information",
};

function RelatedRouteLinks({ links, heading }) {
  if (!links.length) return null;

  return (
    <section className="route-page__related" aria-label={heading}>
      <h2>{heading}</h2>
      <div className="route-link-grid">
        {links.map((link) => (
          <a className="route-link-card" href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}

function CaseStudyGallery({ items, heading, screenshotsLabel, watchDemoLabel }) {
  if (!items?.length) return null;

  return (
    <section
      className={`case-study-gallery ${items.length > 1 ? "case-study-gallery--split" : "case-study-gallery--single"}`}
      aria-label={`${heading} ${screenshotsLabel}`}
    >
      {items.map((item, index) => {
        const image = getProjectImage(item.src);
        const isLead = index === 0;
        const sizes = items.length > 1
          ? `(max-width: 760px) calc(100vw - 32px), (max-width: 1140px) 50vw, 540px`
          : GALLERY_IMAGE_SIZES;

        return (
          <figure className="case-study-gallery__item" key={item.src}>
            <div className="case-study-gallery__frame">
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes={image.srcSet ? sizes : undefined}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={isLead ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={isLead ? "high" : "low"}
              />
            </div>
            {item.caption || item.demoPath ? (
              <figcaption>
                {item.caption}
                {item.demoPath ? (
                  <a className="inline-link case-study-gallery__demo" href={item.demoPath} hrefLang="en">{watchDemoLabel}</a>
                ) : null}
              </figcaption>
            ) : null}
          </figure>
        );
      })}
    </section>
  );
}

function CaseStudyPage({ route, copy, content, caseStudy }) {
  const media = caseStudy?.media?.length
    ? caseStudy.media
    : route.media?.length
      ? route.media
      : route.image
        ? [{ src: route.image, alt: content.heading }]
        : [];

  return (
    <main className="site-main route-page case-study-page">
      <section className="page-intro route-page__intro case-study-page__intro">
        <h1>{content.heading}</h1>
        <p>{content.description ?? route.description}</p>
        {route.live || route.repo ? (
          <div className="card-actions case-study-page__intro-actions">
            {route.live ? (
              <a className="button button--primary" href={route.live} target="_blank" rel="noreferrer">
                {copy.caseStudy.viewLiveSite}
              </a>
            ) : null}
            {route.repo ? (
              <a
                className={`button ${route.live ? "button--secondary" : "button--primary"}`}
                href={route.repo}
                target="_blank"
                rel="noreferrer"
              >
                {copy.caseStudy.viewRepository}
              </a>
            ) : null}
          </div>
        ) : null}
      </section>

      <CaseStudyGallery
        items={media}
        heading={content.heading}
        screenshotsLabel={copy.caseStudy.screenshots}
        watchDemoLabel={copy.ui.watchDemo}
      />

      <div className="case-study-layout">
        <article className="surface-card case-study-story">
          {caseStudy?.sections?.map((section) => (
            <section className="case-study-story__section" key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>

        <aside className="surface-card case-study-sidebar" aria-label={copy.caseStudy.details}>
          {caseStudy?.facts?.length ? (
            <dl className="case-study-facts">
              {caseStudy.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {route.tech?.length ? (
            <div className="case-study-sidebar__section">
              {!route.hideCaseStudyEyebrows ? <p className="eyebrow">{copy.caseStudy.builtWith}</p> : null}
              <div className="chip-list" aria-label={copy.caseStudy.technologiesUsed}>
                {route.tech.map((tech) => (
                  <span className="chip" key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ) : null}

          {route.repo && !route.hideCaseStudyEyebrows ? (
            <div className="case-study-repository">
              <p className="eyebrow">{copy.caseStudy.repository}</p>
              <p>{copy.caseStudy.repositoryDescription}</p>
              <a className="inline-link" href={route.repo} target="_blank" rel="noreferrer">
                {copy.links.github} <span aria-hidden="true">↗</span>
              </a>
            </div>
          ) : null}
        </aside>
      </div>
      <RelatedRouteLinks links={content.links} heading={copy.ui.relatedPages} />
    </main>
  );
}

function SiteFooter({ languageLinks, language, label }) {
  return (
    <footer className="site-footer">
      {languageLinks.length > 1 ? (
        <nav className="site-footer__languages" aria-label={label}>
          {languageLinks.map(({ code, href, name }) => (
            <a key={code} href={href} hrefLang={code} lang={code} aria-current={language === code ? "page" : undefined}>{name}</a>
          ))}
        </nav>
      ) : null}
      <small>© 2026 MartonVegh. Some rights reserved.</small>
    </footer>
  );
}

function FrontendProjectsLandingPage({ route, copy, projects }) {
  const content = getRouteSeoContent(route);
  const featuredProject = projects.find((project) => project.id === "calendar");

  return (
    <main className="site-main route-page frontend-projects-landing">
      <section className="frontend-projects-landing__hero">
        <div className="page-intro frontend-projects-landing__intro">
          <p className="eyebrow">React &amp; JavaScript</p>
          <h1>{content.heading}</h1>
          <p>{content.paragraphs[0]}</p>
          <div className="card-actions frontend-projects-landing__actions">
            <a className="button button--primary" href="/projects/">Browse all projects</a>
            <a className="button button--secondary" href="/projects/homework-calendar/">Read the React case study</a>
          </div>
        </div>

        {featuredProject ? (
          <div className="frontend-projects-landing__featured">
            <p className="eyebrow">Featured React project</p>
            <ProjectCard project={featuredProject} copy={copy} />
          </div>
        ) : null}
      </section>

      <section className="surface-card frontend-projects-landing__handoff">
        <div>
          <h2>Multilingual interfaces and client access</h2>
          {content.paragraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <a className="button button--primary" href="/projects/marvella-design/">Read the Marvella Design case study</a>
      </section>
    </main>
  );
}

function RouteDetailPage({ route, copy, projects, language }) {
  const content = getRouteSeoContent(route);
  const eyebrow = ROUTE_TYPE_LABELS[route.type] ?? "Portfolio page";
  const isCaseStudy = route.type === "case-study";
  const isPaper = route.type === "paper";
  const isProfile = route.type === "profile";
  const isPrivacy = route.id === "privacy";
  const externalLink = content.externalLink;

  if (route.id === "service-frontend") {
    return <FrontendProjectsLandingPage route={route} copy={copy} projects={projects} />;
  }

  if (isCaseStudy) {
    return <CaseStudyPage route={route} copy={copy} content={getLocalizedCaseStudyIntro(route, language, content)} caseStudy={getLocalizedCaseStudy(route, language)} />;
  }

  return (
    <main className="site-main route-page">
      <section className="page-intro route-page__intro">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{content.heading}</h1>
        <p>{route.description}</p>
      </section>

      {route.image ? (
        <section className="route-page__media-shell" aria-label={`${content.heading} image`}>
          <img
            src={route.image}
            alt={content.heading}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </section>
      ) : null}

      <section className="surface-card route-page__body">
        <div className="route-page__copy">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {route.tech?.length ? (
          <div className="chip-list" aria-label="Technologies used">
            {route.tech.map((tech) => (
              <span className="chip" key={tech}>{tech}</span>
            ))}
          </div>
        ) : null}

        {isPrivacy ? (
          <div className="route-page__summary-grid">
            <article>
              <h2>Contact form</h2>
              <p>Submitted name, email address, and message content are used to respond to the message.</p>
            </article>
            <article>
              <h2>Preferences</h2>
              <p>The cookie banner stores the selected preference locally and may save basic page/browser context with that choice.</p>
            </article>
            <article>
              <h2>External links</h2>
              <p>GitHub, ORCID, Google Docs, Gmail, and repository links open external services with separate privacy policies.</p>
            </article>
          </div>
        ) : null}

        <div className="card-actions">
          {route.repo ? (
            <a className="inline-link" href={route.repo} target="_blank" rel="noreferrer">
              {copy.links.github}
            </a>
          ) : null}
          {externalLink ? (
            <a className="inline-link" href={externalLink.href} target="_blank" rel="noreferrer">
              {isPaper ? copy.links.paper : externalLink.label}
            </a>
          ) : null}
          {isProfile ? (
            <>
              <a className="inline-link" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
              <a className="inline-link" href={CV_LINKS.en} target="_blank" rel="noreferrer">CV</a>
              <a className="inline-link" href={`mailto:${PROFILE.email}`}>Email</a>
            </>
          ) : null}
        </div>
      </section>

      <RelatedRouteLinks links={content.links} heading={copy.ui.relatedPages} />
    </main>
  );
}

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return "light";
}

function getInitialPathname() {
  if (typeof window === "undefined") return PRIMARY_PAGE_PATHS.home;
  return normalizePath(window.location.pathname);
}

function getInitialIsMobile() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 760px)").matches;
}

export default function App() {
  const [language, setLanguage] = useState(() => resolveRoute(getInitialPathname()).language);
  const [pathname, setPathname] = useState(getInitialPathname);
  const [theme, setTheme] = useState(getInitialTheme);
  const [isMobile, setIsMobile] = useState(getInitialIsMobile);
  const [backgroundAnimationsPaused, setBackgroundAnimationsPaused] = useState(false);
  const [contactPanelOpenSignal, setContactPanelOpenSignal] = useState(0);
  const route = useMemo(() => resolveRoute(pathname), [pathname]);
  const page = route.page;

  const copy = translations[language] ?? translations.en;
  const cvLink = CV_LINKS[language] ?? CV_LINKS.en;
  const languageLinks = getRouteLanguageLinks(route);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = route.language;
  }, [route.language]);

  useEffect(() => {
    const runtimeSiteUrl = getRuntimeSiteUrl();
    applyRouteMetadata(route, runtimeSiteUrl);
  }, [route]);

  useEffect(() => {
    document.getElementById("seo-content")?.remove();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setPathname(nextPath);
      setLanguage(resolveRoute(nextPath).language);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [route.canonicalPath]);

  const heatmapProps = useMemo(() => {
    const maxDate = heatmapConfig.maxDate ?? new Date();
    const rangeDays = heatmapConfig.rangeDays ?? DEFAULT_HEATMAP_RANGE_DAYS;

    return {
      ...heatmapConfig,
      minDate: heatmapConfig.minDate ?? getRollingHeatmapStartDate(maxDate, rangeDays),
      maxDate,
    };
  }, []);

  const localizedProjects = useMemo(() => PROJECTS_CONTENT.map((project) => {
    const projectTranslations = project.translations ?? {};
    const locale = projectTranslations[language] ?? projectTranslations.en ?? {};
    return {
      id: project.id,
      image: project.image
        ? {
            ...project.image,
            alt: project.image.altTranslations?.[language] ?? project.image.alt,
          }
        : { src: "", alt: "" },
      tech: project.tech ?? [],
      links: project.links ?? {},
      caseStudyPath: CASE_STUDY_PATHS[project.id] ? getLocalizedPath(CASE_STUDY_PATHS[project.id], language) : undefined,
      title: locale.title ?? projectTranslations.en?.title ?? project.title ?? "",
      summary: locale.summary ?? projectTranslations.en?.summary ?? project.summary ?? "",
    };
  }).sort((left, right) => {
    const leftRank = PROJECT_DISPLAY_RANK.get(left.id) ?? Number.MAX_SAFE_INTEGER;
    const rightRank = PROJECT_DISPLAY_RANK.get(right.id) ?? Number.MAX_SAFE_INTEGER;
    return leftRank - rightRank;
  }), [language]);

  const localizedExperience = useMemo(() => EXPERIENCE_CONTENT.map((item) => {
    const experienceTranslations = item.translations ?? {};
    const locale = experienceTranslations[language] ?? experienceTranslations.en ?? {};
    return {
      id: item.id,
      period: item.period,
      title: locale.title ?? experienceTranslations.en?.title ?? item.title ?? "",
      detail: locale.detail ?? experienceTranslations.en?.detail ?? item.detail ?? "",
    };
  }), [language]);

  const localizedWhoAmI = useMemo(() => {
    const whoAmITranslations = WHO_AM_I_CONTENT.translations ?? {};
    const locale = whoAmITranslations[language] ?? whoAmITranslations.en ?? {};
    const favoriteBooks = (WHO_AM_I_CONTENT.favoriteBooks ?? []).slice().sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0)).map((book) => {
      const bookTranslations = book.translations ?? {};
      const bookLocale = bookTranslations[language] ?? bookTranslations.en ?? {};
      return {
        id: book.id,
        rank: book.rank,
        cover: book.cover ?? {},
        title: bookLocale.title ?? bookTranslations.en?.title ?? "",
        subtitle: bookLocale.author ?? bookTranslations.en?.author ?? "",
        note: bookLocale.note ?? bookTranslations.en?.note ?? "",
      };
    });
    const favoritePaintings = (WHO_AM_I_CONTENT.favoritePaintings ?? []).slice().sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0)).map((painting) => {
      const paintingTranslations = painting.translations ?? {};
      const paintingLocale = paintingTranslations[language] ?? paintingTranslations.en ?? {};
      return {
        id: painting.id,
        rank: painting.rank,
        cover: painting.cover ?? {},
        title: paintingLocale.title ?? paintingTranslations.en?.title ?? "",
        subtitle: paintingLocale.artist ?? paintingTranslations.en?.artist ?? "",
        note: paintingLocale.note ?? paintingTranslations.en?.note ?? "",
      };
    });
    const worstBooks = (WHO_AM_I_CONTENT.worstBooks ?? []).slice().sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0)).map((book) => {
      const bookTranslations = book.translations ?? {};
      const bookLocale = bookTranslations[language] ?? bookTranslations.en ?? {};
      return {
        id: book.id,
        rank: book.rank,
        cover: book.cover ?? {},
        title: bookLocale.title ?? bookTranslations.en?.title ?? "",
        author: bookLocale.author ?? bookTranslations.en?.author ?? "",
        reason: bookLocale.reason ?? bookTranslations.en?.reason ?? "",
      };
    });
    return {
      paragraphs: locale.paragraphs ?? whoAmITranslations.en?.paragraphs ?? [],
      bioAccordionTitle: locale.bioAccordionTitle ?? whoAmITranslations.en?.bioAccordionTitle ?? "Read the full profile",
      bioParagraphs: locale.bioParagraphs ?? whoAmITranslations.en?.bioParagraphs ?? [],
      bioQuote: locale.bioQuote ?? whoAmITranslations.en?.bioQuote ?? "",
      bioQuoteSource: locale.bioQuoteSource ?? whoAmITranslations.en?.bioQuoteSource ?? "",
      achievements: locale.achievements ?? whoAmITranslations.en?.achievements ?? [],
      favoriteBooks,
      favoritePaintings,
      worstBooks,
    };
  }, [language]);

  function navigateToPath(nextPath, nextLanguage = language, preserveSearch = false) {
    const normalizedPath = getLocalizedPath(nextPath, nextLanguage);

    if (typeof window !== "undefined" && normalizePath(window.location.pathname) !== normalizedPath) {
      const suffix = preserveSearch ? `${window.location.search}${window.location.hash}` : "";
      window.history.pushState({}, "", `${normalizedPath}${suffix}`);
    }

    startTransition(() => {
      setPathname(normalizedPath);
      setLanguage(nextLanguage);
    });
  }

  function handlePrimaryPageNavigate(nextPage) {
    navigateToPath(PRIMARY_PAGE_PATHS[nextPage] ?? PRIMARY_PAGE_PATHS.home);
  }

  function handleLanguageChange(nextLanguage) {
    navigateToPath(pathname, nextLanguage, true);
  }

  let pageView = (
    <HomePage
      copy={copy}
      heatmapProps={heatmapProps}
    />
  );

  if (page === "projects") pageView = <ProjectsPage copy={copy} projects={localizedProjects} language={language} />;
  if (page === "experience") pageView = <ExperiencePage copy={copy} experience={localizedExperience} />;
  if (page === "whoami") pageView = <WhoAmIPage copy={copy} whoAmI={localizedWhoAmI} />;
  if (page === "video") pageView = <VideoWatchPage route={route} copy={copy} />;
  if (["service", "case-study", "profile", "privacy"].includes(page)) {
    pageView = <RouteDetailPage route={route} copy={copy} projects={localizedProjects} language={language} />;
  }

  return (
    <div className="page-shell">
      <AppBackground paused={backgroundAnimationsPaused} />
      <SiteNav
        page={route.id === "service-frontend" || page === "video" ? "projects" : page}
        onNavigate={handlePrimaryPageNavigate}
        onOpenContactPanel={() => setContactPanelOpenSignal((current) => current + 1)}
        language={language}
        languageLinks={languageLinks}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
        cvLink={cvLink}
        copy={copy}
        isMobile={isMobile}
        backgroundAnimationsPaused={backgroundAnimationsPaused}
        onToggleBackgroundAnimations={() => setBackgroundAnimationsPaused((current) => !current)}
      />
      {pageView}
      <SiteFooter languageLinks={languageLinks} language={language} label={copy.ui.languageLabel} />
      <CookieConsentBanner language={language} page={page} />
      <ContactPanel language={language} page={page} openSignal={contactPanelOpenSignal} isMobile={isMobile} copy={copy} />
    </div>
  );
}
