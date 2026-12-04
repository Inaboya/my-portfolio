import { useEffect, useRef, useState } from "react";
import { CalendarClock, ExternalLink, Mail, X } from "lucide-react";
import { profile } from "../data";
import { useUI } from "../context/UIContext";

const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent("30-minute call")}&body=${encodeURIComponent(
  "Hi David,\n\nI'd like to book a 30-minute call. A few times that work for me (with timezone):\n\n- \n- \n\nWhat I'd like to discuss:\n\n",
)}`;

function bookingUrl(base: string): string {
  // Cal.com reads these to match the site's dark theme and show a month view.
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}theme=dark&layout=month_view`;
}

/** "Book a 30-min call" — embeds David's Cal.com booking page in a modal. */
export default function BookingModal() {
  const { bookingOpen, closeBooking } = useUI();
  if (!bookingOpen) return null;
  return <Dialog onClose={closeBooking} />;
}

function Dialog({ onClose }: { onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasCalendar = profile.booking.trim().length > 0;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[65] flex items-end justify-center bg-ink/75 backdrop-blur-sm animate-fade sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className={`flex w-full flex-col overflow-hidden border border-line bg-panel shadow-[0_30px_80px_rgba(0,0,0,0.6)] animate-rise max-sm:rounded-t-2xl sm:rounded-xl ${
          hasCalendar ? "h-[92vh] sm:h-[min(760px,90vh)] sm:max-w-4xl" : "sm:max-w-md"
        }`}
      >
        <header className="flex items-center justify-between gap-4 border-b border-line/70 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-green/15 text-green">
              <CalendarClock size={18} />
            </span>
            <div>
              <h2 id="booking-title" className="font-display text-base font-semibold text-text">
                Book a 30-min call with David
              </h2>
              <p className="font-mono text-[11px] text-muted">
                {hasCalendar ? "Video call · times shown in your timezone · " : "Video call · "}David is in Lagos (
                {profile.timezone})
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {hasCalendar && (
              <a
                href={profile.booking}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[11px] text-muted hover:bg-white/5 hover:text-text sm:inline-flex"
              >
                Open in new tab <ExternalLink size={12} />
              </a>
            )}
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close booking"
              className="rounded p-2 text-muted hover:bg-white/5 hover:text-text"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {hasCalendar ? (
          <div className="relative flex-1 bg-ink">
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex flex-col items-center gap-3 font-mono text-xs text-muted">
                  <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-green" />
                  Loading David's calendar…
                </div>
              </div>
            )}
            <iframe
              src={bookingUrl(profile.booking)}
              title="Book a 30-minute call with David Momoh"
              onLoad={() => setLoaded(true)}
              className={`h-full w-full border-0 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
              allow="payment"
            />
          </div>
        ) : (
          <div className="flex flex-col gap-4 p-6">
            <p className="text-sm leading-relaxed text-muted">
              Send David a couple of times that suit you and what you'd like to discuss — he'll reply with a calendar
              invite for a 30-minute video call.
            </p>
            <a
              href={mailtoFallback}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded bg-green px-5 py-3 font-mono text-sm font-semibold text-ink transition-colors hover:bg-green/90"
            >
              <Mail size={15} />
              Request a call by email
            </a>
            <p className="text-center font-mono text-[11px] text-muted">{profile.email}</p>
          </div>
        )}
      </div>
    </div>
  );
}
