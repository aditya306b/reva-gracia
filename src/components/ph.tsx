import type { ReactNode } from "react";

/**
 * Shows a business detail. While it is still a placeholder (see src/config/site.ts) it is shown
 * in [square brackets], the brief's convention for "still to be supplied by Reva Gracia".
 */
export function Ph({ label, value, placeholder, children }: { label: string; value?: string; placeholder: boolean; children?: ReactNode }) {
  if (!placeholder) return <>{children ?? value}</>;
  return (
    <span data-placeholder={label} title="To be supplied by Reva Gracia">
      [{label}]
    </span>
  );
}
