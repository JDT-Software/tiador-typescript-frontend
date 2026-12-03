"use client";

import { useId, useState } from "react";

type Props = {
  /** Verb-first name: the accessible name and the tooltip text. */
  label: string;
  /** Keyboard shortcut for the same action, shown as a <kbd> in the tooltip. */
  shortcut?: string;
  icon: React.ReactNode;
  onClick: () => void;
  /** Placement/visibility class for the wrapper (e.g. nav-toggle). */
  className?: string;
  ref?: React.Ref<HTMLButtonElement>;
} & Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-expanded" | "aria-controls">;

/**
 * Square 44px icon-only button with a real tooltip, shown on hover (pointer
 * devices only) and on keyboard focus. Escape hides the tooltip without
 * moving focus. The tooltip is not the accessible name: aria-label is.
 */
export function IconButton({ label, shortcut, icon, onClick, className, ref, ...aria }: Props) {
  const tipId = useId();
  const kbdId = useId();
  const [dismissed, setDismissed] = useState(false);

  return (
    <span
      className={["tooltip-wrap", className].filter(Boolean).join(" ")}
      data-dismissed={dismissed || undefined}
      onMouseLeave={() => setDismissed(false)}
    >
      <button
        ref={ref}
        type="button"
        className="icon-button"
        aria-label={label}
        aria-describedby={shortcut ? kbdId : undefined}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Escape") setDismissed(true);
        }}
        onBlur={() => setDismissed(false)}
        {...aria}
      >
        {icon}
      </button>
      <span role="tooltip" id={tipId} className="tooltip">
        {label}
        {shortcut && (
          <kbd id={kbdId} className="kbd">
            {shortcut}
          </kbd>
        )}
      </span>
    </span>
  );
}
