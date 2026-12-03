"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { List, Phone, X } from "@phosphor-icons/react";
import { CONTACTS, NAV_LINKS, formatPhone, telHref } from "@/lib/site";
import { IconButton } from "./IconButton";

const mainContact = CONTACTS[0];

/** At or below this width the nav is a drawer (matches globals.css). */
const DRAWER_QUERY = "(max-width: 860px)";

export function Header() {
  const [open, setOpen] = useState(false);
  const [isDrawer, setIsDrawer] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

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
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      // The open drawer is modal: Tab and Shift+Tab cycle inside it instead
      // of escaping to the page behind the scrim.
      if (e.key !== "Tab" || !navRef.current) return;
      const items = Array.from(navRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = navRef.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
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
        <Link href="/#top" className="site-header__logo" aria-label="Tiador home">
          <Image src="/images/logo.png" alt="" width={720} height={136} priority />
        </Link>

        <IconButton
          ref={toggleRef}
          className="nav-toggle"
          label="Open menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(true)}
          icon={<List size={22} weight="bold" aria-hidden="true" />}
        />

        <div className="nav-scrim" data-open={open} onClick={close} aria-hidden="true" />

        <nav
          ref={navRef}
          id="site-nav"
          className="site-nav"
          aria-label="Main"
          data-open={open}
          inert={hidden}
          {...(isDrawer && open ? { role: "dialog", "aria-modal": true } : {})}
        >
          <IconButton
            className="site-nav__close"
            label="Close menu"
            shortcut="Esc"
            onClick={close}
            icon={<X size={22} weight="bold" aria-hidden="true" />}
          />
          <ul className="site-nav__links">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  className="site-nav__link"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="site-nav__actions">
            <a href={telHref(mainContact.phone)} className="site-nav__phone">
              <Phone size={18} weight="bold" aria-hidden="true" />
              <span className="icon-label">Call {formatPhone(mainContact.phone)}</span>
            </a>
            <Link href="/#contact" className="btn btn-primary" onClick={() => setOpen(false)}>
              Get a quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
