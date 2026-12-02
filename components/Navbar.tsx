"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const links = [
  { href: "/projects", label: "Projects", short: "Projects" },
  { href: "/writings", label: "Writings", short: "Writings" },
  { href: "/resume.pdf", label: "Download CV", short: "CV", download: true },
];

/** Always expanded within this distance from the top of the page. */
const TOP_ZONE = 32;
/** Scroll distance (px) in one direction before the bar reacts. Hysteresis stops jitter. */
const COLLAPSE_AFTER = 14;
const EXPAND_AFTER = 28;

/**
 * Pixel-block KD mark with a script "l" after the D.
 * The "l" is the Caveat glyph outline inlined as an SVG path, so the logo needs
 * no web font download (it used to pull a ~50 KB font file just for one letter).
 */
function KDMark() {
  return (
    <span className="relative mx-auto block h-7 w-[50px] shrink-0 text-foreground">
      <svg
        width="48"
        height="28"
        viewBox="0 0 34 20"
        aria-hidden
        className="absolute left-0 top-0 block"
      >
        <rect x="0" y="0" width="3" height="20" fill="currentColor" />
        <rect x="3" y="8" width="4" height="4" fill="currentColor" />
        <rect x="7" y="5" width="3" height="3" fill="currentColor" />
        <rect x="7" y="12" width="3" height="3" fill="currentColor" />
        <rect x="10" y="0" width="3" height="5" fill="currentColor" />
        <rect x="10" y="15" width="3" height="5" fill="currentColor" />
        <rect x="18" y="0" width="3" height="20" fill="currentColor" />
        <rect x="21" y="0" width="8" height="3" fill="currentColor" />
        <rect x="21" y="17" width="8" height="3" fill="currentColor" />
        <rect x="28" y="3" width="3" height="3" fill="currentColor" />
        <rect x="28" y="14" width="3" height="3" fill="currentColor" />
        <rect x="31" y="6" width="3" height="8" fill="currentColor" />
      </svg>
      <svg
        width="22"
        height="22"
        viewBox="0 -830 1000 1000"
        aria-hidden
        className="absolute bottom-0 left-[33px] block"
      >
        <path transform="scale(1 -1)" fill="currentColor" d="M134 -4Q115 -9 102.5 5Q90 19 86.5 47Q83 75 91 112Q96 124 99 135.5Q102 147 102 154Q104 164 110 183.5Q116 203 123 224Q130 245 136.5 261.5Q143 278 145 282Q149 282 152 289Q155 296 155 303Q155 311 158.5 321Q162 331 166 335Q166 340 168.5 346.5Q171 353 171 357Q171 361 173.5 365Q176 369 176 373Q183 386 194.5 414.5Q206 443 219.5 478Q233 513 245 547Q257 581 264.5 604.5Q272 628 272 633Q272 641 276.5 646Q281 651 289 651Q292 654 299 655Q306 656 310 656Q310 656 314 652Q318 648 326 640Q334 633 337.5 624Q341 615 341 603Q341 590 337.5 579.5Q334 569 325 549.5Q316 530 297 490Q289 470 280 452.5Q271 435 271 431Q271 427 267.5 419Q264 411 260 399Q256 391 249 375.5Q242 360 234.5 342.5Q227 325 222 312.5Q217 300 217 298Q217 294 216.5 290Q216 286 212 282Q208 282 207.5 276.5Q207 271 207 271Q207 261 191 218Q175 163 161.5 117Q148 71 148 43Q148 19 145 9.5Q142 0 134 -4Z" />
      </svg>
    </span>
  );
}

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const lastY = useRef(0);
  const travel = useRef(0);
  const ticking = useRef(false);
  const lastPointer = useRef<string>("mouse");
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [atTop, setAtTop] = useState(true);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  // Touch: tapping the collapsed KD pill pins the bar open until the next scroll down.
  const [pinned, setPinned] = useState(false);

  const expanded = atTop || scrollingUp || hover || focused || pinned;

  const update = useCallback(() => {
    ticking.current = false;
    const y = window.scrollY;
    const dy = y - lastY.current;
    lastY.current = y;

    const top = y <= TOP_ZONE;
    setAtTop(top);
    if (top) {
      travel.current = 0;
      setScrollingUp(false);
      return;
    }

    // Accumulate distance in the current direction; reset when it flips.
    if (dy !== 0 && Math.sign(dy) !== Math.sign(travel.current)) travel.current = 0;
    travel.current += dy;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const atBottom = y >= maxScroll - 4;

    if (travel.current <= -EXPAND_AFTER) {
      setScrollingUp(true);
    } else if (travel.current >= COLLAPSE_AFTER || atBottom) {
      setScrollingUp(false);
      setPinned(false);
    }
  }, []);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Sync with the restored scroll position, then enable transitions so the
    // first paint never animates.
    const raf = window.requestAnimationFrame(() => {
      update();
      window.requestAnimationFrame(() => {
        if (navRef.current) navRef.current.dataset.ready = "true";
      });
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, [update]);

  // Close a tap-opened bar on outside tap or Escape.
  useEffect(() => {
    if (!pinned) return;
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setPinned(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinned(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const enter = (e: React.PointerEvent) => {
    lastPointer.current = e.pointerType;
    // Hover is a mouse affordance only; touch uses tap-to-expand below.
    if (e.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setHover(true);
  };

  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setHover(false), 160);
  };

  const onFocus = (e: React.FocusEvent) => {
    // Keyboard focus only; a tap-focus must not skip the tap-to-expand step.
    if ((e.target as HTMLElement).matches(":focus-visible")) setFocused(true);
  };

  const onBlur = (e: React.FocusEvent<HTMLElement>) => {
    const next = e.relatedTarget as Node | null;
    if (!next || !e.currentTarget.contains(next)) setFocused(false);
  };

  const onLogoClick = (e: React.MouseEvent) => {
    // On touch, the first tap on the collapsed pill expands it instead of navigating.
    if (!expanded && lastPointer.current !== "mouse") {
      e.preventDefault();
      setPinned(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full max-w-[100vw] px-3 pt-3 sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl justify-center">
        <nav
          ref={navRef}
          aria-label="Primary"
          data-collapsed={!expanded}
          onPointerEnter={enter}
          onPointerDown={(e) => {
            lastPointer.current = e.pointerType;
          }}
          onPointerLeave={leave}
          onFocusCapture={onFocus}
          onBlurCapture={onBlur}
          className="nav-shell relative overflow-hidden rounded-md border border-border/80 bg-background/90 backdrop-blur-md"
        >
          <div className="absolute left-[13px] top-1/2 z-10 -translate-y-1/2">
            <Link
              href="/"
              aria-label="Daniel Kombou home"
              aria-expanded={expanded}
              aria-controls="primary-nav-links"
              onClick={onLogoClick}
              className="nav-hotspot block rounded-md py-1 text-foreground"
            >
              <KDMark />
            </Link>
          </div>

          <ul
            id="primary-nav-links"
            className="nav-links absolute right-2 top-1/2 flex flex-nowrap items-center justify-end gap-0.5 whitespace-nowrap text-xs text-muted sm:right-3 sm:gap-1 sm:text-base"
          >
            {links.map((l) => (
              <li key={l.href} className="shrink-0">
                {l.download ? (
                  <a
                    href={l.href}
                    download="Daniel_Kombou_Resume.pdf"
                    className="inline-block rounded-md bg-foreground px-2 py-1.5 text-[11px] font-medium text-background transition-opacity hover:opacity-90 sm:px-3 sm:text-sm"
                  >
                    <span className="sm:hidden">{l.short}</span>
                    <span className="hidden sm:inline">{l.label}</span>
                  </a>
                ) : (
                  <Link
                    href={l.href}
                    className="nav-hotspot block rounded-md px-1.5 py-1.5 sm:px-3"
                  >
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
