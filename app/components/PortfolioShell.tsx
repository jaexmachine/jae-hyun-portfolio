"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { swarmIntro } from "swarm-intro";
import CustomCursor from "./CustomCursor";
import GravityGrid from "./GravityGrid";

const SWARM_COMPLETE_KEY = "jae-portfolio-swarm-build-complete";

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [pointerEffectsReady, setPointerEffectsReady] = useState(false);

  useEffect(() => {
    const rootElement = root.current;
    const header = rootElement?.querySelector<HTMLElement>(".topbar");
    const nav = header?.querySelector<HTMLElement>(".site-nav");
    const menuButton = header?.querySelector<HTMLButtonElement>(".mobile-menu-toggle");
    const themeButton = header?.querySelector<HTMLButtonElement>(".theme-toggle");
    const toast = rootElement?.querySelector<HTMLElement>(".toast");
    const toastMessage = toast?.querySelector<HTMLElement>(".toast-message");
    let toastTimer = 0;
    let lastToggleY = window.scrollY;
    let navHidden = header?.classList.contains("is-hidden") ?? false;

    const closeMenu = () => {
      nav?.classList.remove("is-open");
      menuButton?.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Open navigation");
    };

    const setActiveLink = (activeId: string) => {
      const navId = activeId === "projects" ? "research" : activeId;
      nav?.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((link) => {
        const active = link.hash.slice(1) === navId;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const applyTheme = (theme: "dark" | "light") => {
      document.documentElement.dataset.theme = theme;
      if (!themeButton) return;
      const next = theme === "dark" ? "light" : "dark";
      themeButton.setAttribute("aria-label", `Switch to ${next} mode`);
      themeButton.title = `Switch to ${next} mode`;
      themeButton.setAttribute("aria-pressed", String(theme === "light"));
      const icon = themeButton.querySelector("span");
      if (icon) icon.textContent = theme === "dark" ? "☼" : "☾";
    };

    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const initialTheme = storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    applyTheme(initialTheme);

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      if (target.closest(".theme-toggle")) {
        const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        applyTheme(nextTheme);
        window.localStorage.setItem("portfolio-theme", nextTheme);
        return;
      }

      if (target.closest(".mobile-menu-toggle")) {
        const open = !nav?.classList.contains("is-open");
        nav?.classList.toggle("is-open", open);
        menuButton?.classList.toggle("is-open", open);
        menuButton?.setAttribute("aria-expanded", String(open));
        menuButton?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
        return;
      }

      const navLink = target.closest<HTMLAnchorElement>(".site-nav a[href^='#']");
      if (navLink) {
        setActiveLink(navLink.hash.slice(1));
        closeMenu();
      }

      if (target.closest("[data-copy-email]")) {
        void navigator.clipboard.writeText("18jaehyun05@gmail.com").then(() => {
          if (!toast) return;
          if (toastMessage) toastMessage.textContent = "Email copied to clipboard";
          toast.classList.add("show");
          window.clearTimeout(toastTimer);
          toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
        }).catch(() => { window.location.href = "mailto:18jaehyun05@gmail.com"; });
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const setNavHidden = (hidden: boolean) => {
      if (hidden === navHidden) return;
      navHidden = hidden;
      header?.classList.toggle("is-hidden", hidden);
      if (hidden) closeMenu();
    };

    const updateNav = () => {
      const y = window.scrollY;
      if (y < 100) {
        setNavHidden(false);
        closeMenu();
        lastToggleY = y;
      } else if (y > lastToggleY + 18) {
        setNavHidden(true);
        lastToggleY = y;
      } else if (y < lastToggleY - 18) {
        setNavHidden(false);
        lastToggleY = y;
      }
    };

    const sections = ["research", "projects", "about", "experience", "recognition", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const navObserver = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - window.innerHeight / 2) - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - window.innerHeight / 2))[0];
      if (current) setActiveLink(current.target.id);
    }, { rootMargin: "-42% 0px -48% 0px", threshold: 0 });
    sections.forEach((section) => navObserver.observe(section));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let swarmComplete = false;
    try {
      swarmComplete = window.sessionStorage.getItem(SWARM_COMPLETE_KEY) === "true";
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }
    const themeTokens = getComputedStyle(document.documentElement);
    let swarm: ReturnType<typeof swarmIntro> | null = null;
    let disposed = false;
    if (!swarmComplete && rootElement) {
      swarm = swarmIntro({
        root: rootElement,
        targets: "[data-reveal]",
        cursors: window.innerWidth < 680 ? 2 : 3,
        maxCursors: window.innerWidth < 680 ? 3 : 4,
        speed: 0.78,
        logo: false,
        color: themeTokens.getPropertyValue("--action").trim(),
        background: themeTokens.getPropertyValue("--bg").trim(),
        skipButton: "Skip build ↗",
        respectReducedMotion: true,
        onComplete: () => {
          if (disposed) return;
          try {
            window.sessionStorage.setItem(SWARM_COMPLETE_KEY, "true");
          } catch {
            // The build still completes when storage is unavailable.
          }
          const status = rootElement.querySelector<HTMLElement>("[data-swarm-status]");
          if (status) status.textContent = "Portfolio build complete.";
        },
      });
      const status = rootElement.querySelector<HTMLElement>("[data-swarm-status]");
      if (status) status.textContent = "Portfolio build simulation in progress. Press Escape or choose Skip build to reveal everything.";
    }

    const supportsHover = window.matchMedia("(pointer: fine) and (any-hover: hover)").matches;
    const enablePointerEffects = () => setPointerEffectsReady(true);
    if (supportsHover && !reducedMotion) {
      window.addEventListener("pointermove", enablePointerEffects, { once: true, passive: true });
    }

    updateNav();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", updateNav, { passive: true });

    return () => {
      disposed = true;
      window.clearTimeout(toastTimer);
      navObserver.disconnect();
      swarm?.destroy();
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", updateNav);
      window.removeEventListener("pointermove", enablePointerEffects);
    };
  }, []);

  return <main ref={root} className="portfolio-shell">
    {pointerEffectsReady && <GravityGrid />}
    <div className="ambient-orb orb-a" /><div className="ambient-orb orb-b" />
    {children}
    <span className="sr-only" role="status" aria-live="polite" data-swarm-status />
    <div className="toast" role="status" aria-live="polite"><span className="toast-message" /><span aria-hidden="true">✓</span></div>
    {pointerEffectsReady && <CustomCursor />}
  </main>;
}
