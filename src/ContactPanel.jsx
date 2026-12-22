import { useEffect, useRef, useState } from "react";

export default function ContactPanel({ language, page, openSignal, isMobile, copy }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorKey, setErrorKey] = useState("");
  const [position, setPosition] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const panelRef = useRef(null);
  const dragCleanupRef = useRef(null);
  const contactCopy = copy.contactForm;

  useEffect(() => {
    if (!openSignal) return;
    setErrorKey("");
    setPosition(null);
    setIsOpen(true);
  }, [openSignal]);

  useEffect(() => {
    if (isMobile) {
      setPosition(null);
    }
  }, [isMobile]);

  useEffect(() => () => {
    if (dragCleanupRef.current) {
      dragCleanupRef.current();
      dragCleanupRef.current = null;
    }
  }, []);

  if (!isOpen) return null;

  function updateField(event) {
    const { name, value } = event.target;
    setErrorKey("");
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function closePanel() {
    setErrorKey("");
    setIsOpen(false);
  }

  function clearDragListeners() {
    if (dragCleanupRef.current) {
      dragCleanupRef.current();
      dragCleanupRef.current = null;
    }

    document.body.style.userSelect = "";
    document.body.style.cursor = "";
  }

  function clampPosition(nextX, nextY, width, height) {
    const margin = 12;
    const maxX = Math.max(margin, window.innerWidth - width - margin);
    const maxY = Math.max(margin, window.innerHeight - height - margin);

    return {
      x: Math.min(Math.max(nextX, margin), maxX),
      y: Math.min(Math.max(nextY, margin), maxY),
    };
  }

  function handleDragStart(event) {
    if (isMobile) return;
    if (event.button !== 0) return;

    const panel = panelRef.current;
    if (!panel) return;

    clearDragListeners();

    const rect = panel.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";

    const handlePointerMove = (moveEvent) => {
      const nextPosition = clampPosition(
        moveEvent.clientX - offsetX,
        moveEvent.clientY - offsetY,
        panel.offsetWidth,
        panel.offsetHeight,
      );
      setPosition(nextPosition);
    };

    const handlePointerUp = () => {
      clearDragListeners();
    };

    dragCleanupRef.current = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    event.preventDefault();
  }

  function buildPayload() {
    return {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      language,
      page,
      referrer: typeof document === "undefined" ? "" : document.referrer,
      submittedAtClient: new Date().toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      url: typeof window === "undefined" ? "" : window.location.href,
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const invalidField = Array.from(event.currentTarget.elements).find((field) =>
      field.required && (!field.validity.valid || !field.value.trim())
    );
    if (invalidField) {
      setErrorKey(invalidField.validity.typeMismatch ? "invalidEmail" : "requiredFields");
      invalidField.focus();
      return;
    }

    setErrorKey("");
    setIsSubmitting(true);

    try {
      const { saveContactSubmission } = await import("./firebase");
      await saveContactSubmission(buildPayload());
      setFormData({
        name: "",
        email: "",
        message: "",
      });
      setIsOpen(false);
    } catch (error) {
      console.error("Contact submission failed:", error);
      setErrorKey("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  const panelStyle = position
    ? {
        left: `${position.x}px`,
        top: `${position.y}px`,
        bottom: "auto",
        transform: "none",
      }
    : undefined;

  return (
    <div className="contact-panel-shell" aria-label={contactCopy.shellLabel}>
      <aside
        ref={panelRef}
        className={`contact-panel ${isMobile ? "contact-panel--mobile" : ""} ${position ? "contact-panel--floating" : ""}`}
        style={panelStyle}
      >
        <div className="contact-panel__inner">
          {!isMobile ? (
            <button
              type="button"
              className="contact-panel__drag-handle"
              onPointerDown={handleDragStart}
              aria-label={contactCopy.dragLabel}
            >
              <span className="contact-panel__drag-pill" />
            </button>
          ) : null}

          <div className="contact-panel__copy">
            <h2>{contactCopy.title}</h2>
          </div>

          <form className="contact-panel__form" onSubmit={handleSubmit} noValidate>
            <label className="contact-panel__field">
              <span>{contactCopy.name}</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={updateField}
                required
              />
            </label>

            <label className="contact-panel__field">
              <span>{contactCopy.email}</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={updateField}
                required
              />
            </label>

            <label className="contact-panel__field contact-panel__field--wide">
              <span>{contactCopy.message}</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={updateField}
                placeholder={contactCopy.messagePlaceholder}
                rows="4"
                required
              />
            </label>

            <div className="contact-panel__actions">
              <button type="button" className="button button--secondary" onClick={closePanel} disabled={isSubmitting}>
                {contactCopy.close}
              </button>
              <button type="submit" className="button button--primary" disabled={isSubmitting}>
                {isSubmitting ? contactCopy.sending : contactCopy.send}
              </button>
            </div>

            {errorKey ? <p className="contact-panel__feedback" role="alert">{contactCopy[errorKey]}</p> : null}
          </form>
        </div>
      </aside>
    </div>
  );
}
