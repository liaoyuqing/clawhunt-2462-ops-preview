import { expect } from "vitest";

/**
 * Shared assertion used by every component test. It encodes what "not clickable" means for
 * a link variable: a span, no anchor ancestor, aria-disabled, removed from tab order, and a
 * click that changes nothing.
 */
export function assertLinkStubIsInert(element: HTMLElement): void {
  expect(element).toBeTruthy();
  expect(element.tagName).toBe("SPAN");
  expect(element.closest("a")).toBeNull();
  expect(element.getAttribute("aria-disabled")).toBe("true");
  expect(element.getAttribute("tabindex")).toBe("-1");
  expect(element.hasAttribute("href")).toBe(false);
  expect(element.dataset.testid ?? element.getAttribute("data-testid")).toBe("link-stub");
}

export function expectNoNavigation(element: HTMLElement, before: string): void {
  element.click();
  expect(window.location.href).toBe(before);
}
