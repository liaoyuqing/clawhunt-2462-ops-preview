import type { ReactNode } from "react";

const TOKEN_PATTERN = /\{\{([a-zA-Z0-9_]+)\}\}/g;

/**
 * Channel copy may embed link variables such as {{signup_link}}. They must never
 * become real anchors: every variable is rendered as a muted, non-interactive stub.
 */
export function renderWithTokens(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  TOKEN_PATTERN.lastIndex = 0;
  while ((match = TOKEN_PATTERN.exec(text)) !== null) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(
      <span
        key={`token-${match.index}`}
        className="ops-inline-token"
        role="button"
        aria-disabled="true"
        tabIndex={-1}
        data-token={match[1]}
      >
        {match[0]}
      </span>,
    );
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export function hasToken(text: string): boolean {
  TOKEN_PATTERN.lastIndex = 0;
  return TOKEN_PATTERN.test(text);
}

export function isTokenOnly(text: string): boolean {
  return /^\{\{[a-zA-Z0-9_]+\}\}$/.test(text.trim());
}
