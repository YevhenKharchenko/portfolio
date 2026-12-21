import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  label: string;
  className: string;
  children: ReactNode;
  "data-project"?: string;
  tabIndex?: -1;
};

export function ExternalLink({ label, ...props }: ExternalLinkProps) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
    />
  );
}
