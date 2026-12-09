import type { MouseEvent, KeyboardEvent } from "react";

export interface LinkStubProps {
  label: string;
  tone?: "muted" | "primary";
  /** Kept for hosts that want to record a click-through attempt; the stub never navigates. */
  onNavigate?: (label: string) => void;
}

/**
 * Non-clickable stand-in for a link variable. Deliberately not an anchor: no href,
 * aria-disabled=true, tabIndex=-1, and every activation path is cancelled.
 */
export function LinkStub({ label, tone = "muted" }: LinkStubProps) {
  const block = (event: MouseEvent<HTMLSpanElement> | KeyboardEvent<HTMLSpanElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  return (
    <span
      role="button"
      aria-disabled="true"
      tabIndex={-1}
      aria-label={`${label}（仅预览，不可点击）`}
      className={`ops-linkstub ops-linkstub--${tone}`}
      data-testid="link-stub"
      onClick={block}
      onKeyDown={block}
    >
      {label}
    </span>
  );
}
