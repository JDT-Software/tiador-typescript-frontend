"use client"; // Error boundaries must be Client Components.

import { useEffect, useState } from "react";
import { CONTACTS, telHref } from "@/lib/site";

/**
 * Shown when something on the page throws. The visible copy stays plain;
 * the technical detail only goes to the clipboard, for support.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const contact = CONTACTS[0];

  useEffect(() => {
    console.error(error);
  }, [error]);

  async function copyDetails() {
    const details = {
      message: error instanceof Error ? error.message : String(error),
      digest: error instanceof Error && "digest" in error ? error.digest : undefined,
      url: window.location.href,
      time: new Date().toISOString(),
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(details, null, 2));
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <main id="top" className="status-page" tabIndex={-1}>
      <div className="container status-page__inner">
        <p className="label">Something went wrong</p>
        <h1 className="heading">This page didn&apos;t load properly</h1>
        <p className="lead">Try again, and if it keeps happening, call us and we&apos;ll help directly.</p>
        <div className="status-page__actions">
          <button type="button" className="btn btn-primary" onClick={() => retry()}>
            Try again
          </button>
          <a href={telHref(contact.phone)} className="btn btn-secondary">
            Call {contact.firstName}
          </a>
          <button type="button" className="btn btn-text" onClick={copyDetails}>
            Copy error details
          </button>
        </div>
        <p className="status-page__note" role="status">
          {copied === "done" && "Error details copied. Paste them into a message to us."}
          {copied === "failed" && "Copying isn't available in this browser. Try again, or call us."}
        </p>
      </div>
    </main>
  );
}
