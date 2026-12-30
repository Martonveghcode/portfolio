import { Fragment, startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import ContributionHeatmap from "./ContributionHeatmap";
import ContactPanel from "./ContactPanel";
import { EXPERIENCE_CONTENT, PROJECTS_CONTENT, PUBLICATIONS } from "./content";
import CookieConsentBanner from "./CookieConsentBanner";
import PortfolioSnapshot from "./PortfolioSnapshot";
import { WHO_AM_I_CONTENT } from "./WHO_AM_I_CONTENT";
import heatmapConfig from "./heatmap";
import { getProjectOverview } from "./projectOverviews";
import { getPrivacySections } from "./privacyCopy";
import { localizedUi } from "./localizedUi";
import { updatePageHead } from "./pageHead";
import { GALLERY_IMAGE_SIZES, PROJECT_CARD_IMAGE_SIZES, getProjectImage } from "./projectMedia";
import { PRIMARY_PAGE_PATHS, getLocalizedPath, getProjectInfoPath, getRouteLanguageLinks, normalizePath, resolveRoute } from "./routes";
import { CV_LINKS, LANGUAGE_OPTIONS, PAGES, PROFILE, PROFILE_LINKS, translations } from "./siteData";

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
      {languageLinks.map(({ code, label: shortLabel, name, href }) => {
        const isActive = language === code;
        const className = `language-chip ${isActive ? "language-chip--active" : ""}`;

        return (
          <a
            key={code}
            className={className}
            href={href}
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
          <option value={option.code} key={option.code} lang={option.code} aria-label={option.name}>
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
                  {backgroundAnimationsPaused ? localizedUi[language].resumeAnimations : localizedUi[language].reduceAnimations}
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

function PortfolioLink({ language }) {
  return (
    <a className="inline-link" href={getLocalizedPath(PRIMARY_PAGE_PATHS.home, language)}>
      <span aria-hidden="true">← </span>{translations[language].portfolioLink}
    </a>
  );
}

function ProjectsLink({ language }) {
  const copy = translations[language];
  return (
    <a className="inline-link projects-link" href={getLocalizedPath(PRIMARY_PAGE_PATHS.projects, language)}>
      {copy.allProjects}<span aria-hidden="true"> →</span>
    </a>
  );
}

function PortfolioLinks({ language }) {
  return (
    <div className="portfolio-links">
      <PortfolioLink language={language} />
      <ProjectsLink language={language} />
    </div>
  );
}

function VideoWatchPage({ route }) {
  const { language, heading } = route;
  const ui = localizedUi[language];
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
    <main className="site-main route-page watch-page" aria-label={heading}>
      <h1 className="page-heading">{heading}</h1>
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
        <p>{ui.demo.text}</p>
      </div>
      <div className="card-actions">
        <a className="button button--secondary" href={getProjectInfoPath("ti-nspire-cxii-custom-keyboard-remap", language)}>{ui.backToProject}</a>
      </div>
      <PortfolioLinks language={language} />
    </main>
  );
}

function ProjectCard({ project, copy, language, index }) {
  const infoLabel = localizedUi[language].info;
  const image = getProjectImage(project.image.src);
  return (
    <article className="project-card">
      <div
        className={`project-media ${project.image?.src ? "" : "project-media--empty"} ${project.image?.fit === "contain" ? "project-media--contain" : ""} ${project.id === "secusearch" ? "project-media--secusearch" : ""}`}
      >
        {project.image.src ? (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.srcSet ? PROJECT_CARD_IMAGE_SIZES : undefined}
            alt={project.image.alt || project.title}
            width={project.image.width}
            height={project.image.height}
            loading={index < 2 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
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
          <h2>
            <a href={project.caseStudyPath}>{project.title}</a>
          </h2>
          <p className="muted">{project.summary}</p>
        </div>

        <div className="card-actions">
          {project.caseStudyPath ? (
            <a className="inline-link" href={project.caseStudyPath} aria-label={`${infoLabel}: ${project.title}`}>
              {infoLabel}
            </a>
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

function ExperienceTimeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article key={item.id} className="timeline-item">
          <span className="timeline-item__period">{item.period}</span>
          <div className="timeline-item__card">
            <h2>{item.title}</h2>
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
          <h2>{title}</h2>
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

function IndustryContributions({ title }) {
  return (
    <section className="industry-contributions" aria-labelledby="industry-contributions-title">
      <h2 id="industry-contributions-title" className="industry-contributions__title">
        {title}
      </h2>
      <div className="industry-contributions__logo-line">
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

function HomePage({ copy, heatmapProps, language }) {
  const ui = localizedUi[language];
  return (
    <main className="site-main site-main--home">
      <section className="hero">
        <div className="hero-card">
          <h1>{PROFILE.name} <span className="hero-focus">{copy.heroFocus}</span></h1>
          <p className="hero-description">{copy.aboutBlurb}</p>
        </div>

        <div className="hero-photo">
          <img src="/hero-mountain.webp" width="1200" height="1600" fetchPriority="high" alt={ui.mountain} />
        </div>

        <div className="hero-rail">
          <div className="surface-card heatmap-card" data-nosnippet="">
            {heatmapProps && <ContributionHeatmap
              {...heatmapProps}
              username={PROFILE.githubHandle}
              language={language}
              cellSize={16}
              minCellSize={10}
              fitToWidth
            />}
          </div>
          <IndustryContributions title={ui.industry} />
        </div>
      </section>
    </main>
  );
}

function ProjectsPage({ copy, projects, language }) {
  return (
    <main className="site-main" aria-label={copy.projectsTitle}>
      <div className="projects-heading">
        <div className="projects-heading__title">
          <h1 className="page-heading">{copy.projectsTitle}</h1>
          <a className="publications-button" href={getLocalizedPath(PRIMARY_PAGE_PATHS.publications, language)}>
            {copy.publications}
          </a>
        </div>
        <PortfolioLink language={language} />
      </div>
      <div className="project-grid project-grid--full">
        {projects.map((project, index) => (
          <Fragment key={project.id}>
            <ProjectCard project={project} copy={copy} language={language} index={index} />
            {project.id === "secusearch" && <PortfolioSnapshot language={language} />}
          </Fragment>
        ))}
      </div>
    </main>
  );
}

function PublicationsPage({ copy, language }) {
  const dateFormat = new Intl.DateTimeFormat(language === "en" ? "en-GB" : language, {
    dateStyle: "medium", timeZone: "UTC",
  });

  return (
    <main className="site-main publications-page" aria-label={copy.publications}>
      <div className="projects-heading">
        <h1 className="page-heading">{copy.publications}</h1>
        <ProjectsLink language={language} />
      </div>
      <ul className="surface-card publication-list">
        {PUBLICATIONS.map(({ title, added, description, url }) => (
          <li key={url}>
            <header>
              <h2>{title[language]}</h2>
              <span className="publication-date">
                {copy.addedLabel} <time dateTime={added}>{dateFormat.format(new Date(added))}</time>
              </span>
            </header>
            <p className="muted">{description[language]}</p>
            <a className="inline-link" href={url} hrefLang="en" target="_blank" rel="noreferrer" aria-label={`${copy.openDocument} — ${title[language]}`}>
              {copy.openDocument} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="portfolio-links"><PortfolioLink language={language} /></div>
    </main>
  );
}

function ExperiencePage({ copy, experience, language }) {
  return (
    <main className="site-main site-main--reading" aria-label={copy.experienceTitle}>
      <h1 className="page-heading">{copy.experienceTitle}</h1>
      <ExperienceTimeline items={experience} />
      <PortfolioLinks language={language} />
    </main>
  );
}

function WhoAmIPage({ copy, whoAmI, language }) {
  const ui = localizedUi[language];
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
    <main className="site-main" aria-label={copy.whoAmITitle}>
      <h1 className="page-heading">{copy.whoAmITitle}</h1>
      <section className={`whoami-grid ${isProfileOpen ? "whoami-grid--profile-open" : ""}`}>
        <div className={`whoami-profile ${isProfileOpen ? "whoami-profile--open" : ""}`}>
          <ProfileTextAccordion
            title={whoAmI.bioAccordionTitle}
            paragraphs={whoAmI.bioParagraphs}
            quote={whoAmI.bioQuote}
            quoteSource={whoAmI.bioQuoteSource}
            isOpen={isProfileOpen}
            onToggle={handleProfileToggle}
          />
          {showProfileImage ? (
            <div className="whoami-profile__media">
              <div className="prose-media">
                <img
                  src={PROFILE.profileImage}
                  alt={ui.portrait}
                  width="748"
                  height="1625"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
          ) : null}
        </div>
        <section className="canoe-achievements">
          <SectionHeader title={copy.sportsAchievementsTitle} />
          <div className="achievement-media">
            <img
              src={PROFILE.sportsImage}
              alt={ui.canoe}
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
        </section>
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
      <PortfolioLinks language={language} />
    </main>
  );
}

function CaseStudyGallery({ items, layout, description, compact, projectLinks, demoLink }) {
  const sizes = items.length > 1
    ? "(max-width: 760px) calc(100vw - 32px), (max-width: 1140px) 50vw, 540px"
    : GALLERY_IMAGE_SIZES;

  return (
    <div className={`case-study-gallery${compact ? " case-study-gallery--compact" : ""}`} data-layout={layout}>
      <article className="case-study-description">
        <div className="case-study-description__body">
          {description}
          {projectLinks}
        </div>
      </article>
      {items.map((item, index) => {
        const image = getProjectImage(item.src);
        const isLead = index === 0;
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
            {isLead && demoLink && <figcaption className="case-study-gallery__caption">{demoLink}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}


function CaseStudyPage({ route, copy }) {
  const { project, language, heading } = route;
  const ui = localizedUi[language];
  const { summary, details } = getProjectOverview(project.id, language);
  const updatedLabel = new Intl.DateTimeFormat(language === "en" ? "en-GB" : language, {
    dateStyle: "long", timeZone: "UTC",
  }).format(new Date(route.updated));
  const media = route.media.map((item) => ({
    ...item,
    alt: item.altTranslations?.[language] ?? (language === "en" && item.alt ? item.alt : ui.projectImage(heading)),
  }));
  const demo = media.find((item) => item.demoPath);
  const demoPath = demo ? getLocalizedPath(demo.demoPath, language) : null;

  return (
    <main className={`site-main route-page case-study-page${route.compact ? " case-study-page--compact" : ""}`} aria-label={heading}>
      <CaseStudyGallery
        items={media}
        layout={route.id}
        compact={route.compact}
        description={(
          <>
            <h1 className="page-heading">{heading}</h1>
            <div className="case-study-byline">
              <a href={getLocalizedPath(PRIMARY_PAGE_PATHS.home, language)} rel="author">{PROFILE.name}</a>
              <span>{copy.updatedLabel} <time dateTime={route.updated}>{updatedLabel}</time></span>
              <ProjectsLink language={language} />
            </div>
            <p className="case-study-summary">{summary}</p>
            <p>{details}</p>
          </>
        )}
        projectLinks={(project.links.github || route.windowsDownload) && (
          <div className="card-actions case-study-project-links">
            {route.windowsDownload && (
              <a className="button button--primary" href={route.windowsDownload}>
                {copy.ui.downloadForWindows} ({route.windowsDownload.split(".").at(-1).toUpperCase()})
              </a>
            )}
            {project.links.github && (
              <a className="button button--secondary case-study-repository-link" href={project.links.github} target="_blank" rel="noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
                {copy.links.github}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
        demoLink={demoPath && (
          <a className="button button--secondary" href={demoPath}>{copy.ui.watchDemo}</a>
        )}
      />
    </main>
  );
}

function SiteFooter({ language }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__links">
        {PROFILE_LINKS.map(({ label, href }) => (
          <a className="inline-link" key={href} href={href} rel="me noreferrer" target="_blank">{label}</a>
        ))}
        <a className="inline-link" href={getLocalizedPath("/privacy/", language)}>{localizedUi[language].cookie.link}</a>
      </div>
      <small>© 2026 Marton Vegh</small>
    </footer>
  );
}

function PrivacyPage({ language }) {
  const ui = localizedUi[language].privacy;
  return (
    <main className="site-main site-main--reading privacy-page">
      <h1>{ui.heading}</h1>
      <div className="surface-card privacy-page__policy">
        {getPrivacySections(language).map(({ heading, text }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section>
          <h2>{ui.contact}</h2>
          <p>{ui.email} <a className="inline-link" href={"mailto:" + PROFILE.email}>{PROFILE.email}</a></p>
        </section>
      </div>
      <PortfolioLinks language={language} />
    </main>
  );
}

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return "light";
}

// Match the static page on the first render, then enable browser-only preferences and data.
const subscribeToHydration = () => () => {};

function getInitialIsMobile() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 760px)").matches;
}

export default function App({ initialPathname }) {
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [pathname, setPathname] = useState(initialPathname);
  const [theme, setTheme] = useState(getInitialTheme);
  const [isMobile, setIsMobile] = useState(getInitialIsMobile);
  const [backgroundAnimationsPaused, setBackgroundAnimationsPaused] = useState(false);
  const [contactPanelOpenSignal, setContactPanelOpenSignal] = useState(0);
  const route = useMemo(() => resolveRoute(pathname), [pathname]);
  const { page, language } = route;

  const copy = translations[language] ?? translations.en;
  const cvLink = CV_LINKS[language] ?? CV_LINKS.en;
  const languageLinks = getRouteLanguageLinks(route);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    updatePageHead(route);
    if (window.location.pathname !== route.path) {
      window.history.replaceState({}, "", route.path + window.location.search + window.location.hash);
    }
  }, [route]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setPathname(nextPath);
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
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0 });
  }, [route.path]);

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
            alt: project.image.altTranslations?.[language] ?? (language === "en" ? project.image.alt : localizedUi[language].projectImage(locale.title)),
          }
        : { src: "", alt: "" },
      tech: project.tech ?? [],
      links: project.links ?? {},
      caseStudyPath: getProjectInfoPath(project.id, language),
      title: locale.title ?? projectTranslations.en?.title ?? project.title ?? "",
      summary: locale.summary ?? projectTranslations.en?.summary ?? project.summary ?? "",
    };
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
        cover: { ...book.cover, alt: localizedUi[language].cover(bookLocale.title ?? bookTranslations.en.title) },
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
        cover: { ...painting.cover, alt: paintingLocale.title ?? paintingTranslations.en.title },
        title: paintingLocale.title ?? paintingTranslations.en?.title ?? "",
        subtitle: paintingLocale.artist ?? paintingTranslations.en?.artist ?? "",
        note: paintingLocale.note ?? paintingTranslations.en?.note ?? "",
      };
    });
    return {
      bioAccordionTitle: locale.bioAccordionTitle ?? whoAmITranslations.en?.bioAccordionTitle ?? "Read the full profile",
      bioParagraphs: locale.bioParagraphs ?? whoAmITranslations.en?.bioParagraphs ?? [],
      bioQuote: locale.bioQuote ?? whoAmITranslations.en?.bioQuote ?? "",
      bioQuoteSource: locale.bioQuoteSource ?? whoAmITranslations.en?.bioQuoteSource ?? "",
      achievements: locale.achievements ?? whoAmITranslations.en?.achievements ?? [],
      favoriteBooks,
      favoritePaintings,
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
      heatmapProps={hydrated ? heatmapProps : null}
      language={language}
    />
  );

  if (page === "projects") pageView = <ProjectsPage copy={copy} projects={localizedProjects} language={language} />;
  if (page === "publications") pageView = <PublicationsPage copy={copy} language={language} />;
  if (page === "experience") pageView = <ExperiencePage copy={copy} experience={localizedExperience} language={language} />;
  if (page === "whoami") pageView = <WhoAmIPage copy={copy} whoAmI={localizedWhoAmI} language={language} />;
  if (page === "video") pageView = <VideoWatchPage route={route} />;
  if (page === "case-study") pageView = <CaseStudyPage route={route} copy={copy} />;
  if (page === "privacy") pageView = <PrivacyPage language={language} />;

  return (
    <div className="page-shell">
      <AppBackground paused={backgroundAnimationsPaused} />
      <SiteNav
        page={page === "case-study" || page === "video" || page === "publications" ? "projects" : page}
        onNavigate={handlePrimaryPageNavigate}
        onOpenContactPanel={() => setContactPanelOpenSignal((current) => current + 1)}
        language={language}
        languageLinks={languageLinks}
        onLanguageChange={handleLanguageChange}
        theme={hydrated ? theme : "light"}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
        cvLink={cvLink}
        copy={copy}
        isMobile={hydrated && isMobile}
        backgroundAnimationsPaused={backgroundAnimationsPaused}
        onToggleBackgroundAnimations={() => setBackgroundAnimationsPaused((current) => !current)}
      />
      {pageView}
      <SiteFooter language={language} />
      {hydrated && <CookieConsentBanner language={language} page={page} />}
      <ContactPanel language={language} page={page} openSignal={contactPanelOpenSignal} isMobile={isMobile} copy={copy} />
    </div>
  );
}
