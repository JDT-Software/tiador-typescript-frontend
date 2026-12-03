import Link from "next/link";
import { CONTACTS, telHref } from "@/lib/site";

/** Served as out/404.html, which GitHub Pages shows for any unknown URL. */
export default function NotFound() {
  const contact = CONTACTS[0];
  return (
    <main id="top" className="status-page" tabIndex={-1}>
      <div className="container status-page__inner">
        <p className="label">Page not found</p>
        <h1 className="heading">This page doesn&apos;t exist</h1>
        <p className="lead">
          The link may be out of date. Everything we do is on the home page, or call us for a quote.
        </p>
        <div className="status-page__actions">
          <Link href="/" className="btn btn-primary">
            Go to home page
          </Link>
          <a href={telHref(contact.phone)} className="btn btn-secondary">
            Call {contact.firstName}
          </a>
        </div>
      </div>
    </main>
  );
}
