"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

/** At or below this width the nav is a drawer (matches globals.css). */
const DRAWER_QUERY = "(max-width: 860px)";

export function Header() {
  const [open, setOpen] = useState(false);
  const [isDrawer, setIsDrawer] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(DRAWER_QUERY);
    const sync = () => {
      setIsDrawer(mq.matches);
      if (!mq.matches) setOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  // While closed on small screens the drawer is off-screen; inert keeps it
  // out of the tab order and away from screen readers.
  const hidden = isDrawer && !open;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="site-header__logo" aria-label="Tiador home">
          <Image src="/images/logo.png" alt="" width={720} height={136} priority />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="icon-button nav-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(true)}
        >
          <List size={22} weight="bold" aria-hidden="true" />
        </button>

        <div className="nav-scrim" data-open={open} onClick={close} aria-hidden="true" />

        <nav
          id="site-nav"
          className="site-nav"
          aria-label="Main"
          data-open={open}
          inert={hidden}
          {...(isDrawer && open ? { role: "dialog", "aria-modal": true } : {})}
        >
          <button type="button" className="icon-button site-nav__close" aria-label="Close menu" onClick={close}>
            <X size={22} weight="bold" aria-hidden="true" />
          </button>
          <ul className="site-nav__links">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  className="site-nav__link"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>
            Get a quote
          </a>
        </nav>
      </div>
    </header>
  );
}
