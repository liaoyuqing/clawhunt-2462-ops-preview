import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import {
  CommunityMessagePreview,
  SubscribeMessagePreview,
  WechatArticlePreview,
  XhsNotePreview,
} from "../index";
import {
  communityMessageSample,
  subscribeMessageSample,
  wechatArticleSample,
  xhsNoteSample,
} from "../fixtures/samples";
import { assertLinkStubIsInert, expectNoNavigation } from "./inertProbe";

// One phrase only: the acceptance criterion fixes the watermark wording, so the
// tiled layer and the footer stamp share the same constant.
const WATERMARK_TEXT = "草稿预览，未发布";

describe("AC1 - every preview shows the not-published stamp", () => {
  const cases = [
    ["WechatArticlePreview", () => render(<WechatArticlePreview data={wechatArticleSample} />)],
    ["XhsNotePreview", () => render(<XhsNotePreview data={xhsNoteSample} />)],
    ["CommunityMessagePreview", () => render(<CommunityMessagePreview data={communityMessageSample} />)],
    ["SubscribeMessagePreview", () => render(<SubscribeMessagePreview data={subscribeMessageSample} />)],
  ] as const;

  for (const [name, mount] of cases) {
    it(`${name} renders a visible "${WATERMARK_TEXT}" stamp`, () => {
      const { unmount } = mount();
      const stamp = screen.getByTestId("preview-stamp");
      expect(stamp).toBeVisible();
      expect(stamp).toHaveTextContent(WATERMARK_TEXT);
      expect(within(stamp).getByTestId("preview-stamp-time")).toHaveTextContent(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
      // Both the tiled layer and the footer stamp use the same single phrase.
      expect(screen.getByTestId("watermark")).toHaveTextContent(WATERMARK_TEXT);
      expect(screen.getByTestId("watermark").querySelectorAll(".ops-watermark__tile")).toHaveLength(9);
      unmount();
    });

    it(`${name} keeps the watermark layer transparent to pointer events`, () => {
      const { unmount } = mount();
      const layer = screen.getByTestId("watermark-layer");
      expect(layer).toBeInTheDocument();
      expect(layer).not.toHaveAttribute("data-blocking");
      unmount();
    });
  }

  it("renders inside the fixed 375px phone frame", () => {
    render(<WechatArticlePreview data={wechatArticleSample} />);
    const frame = screen.getByTestId("phone-frame");
    expect(frame.getAttribute("data-frame-width")).toBe("375");
    expect(frame).toHaveStyle({ width: "375px" });
  });
});

describe("AC3 - {{signup_link}} is rendered as an inert stub", () => {
  it("WechatArticlePreview signup link is not clickable", () => {
    render(<WechatArticlePreview data={wechatArticleSample} />);
    const stub = screen.getByTestId("link-stub");
    assertLinkStubIsInert(stub);
    expectNoNavigation(stub, window.location.href);
    const inline = screen.getByText("{{signup_link}}");
    expect(inline).toBeTruthy();
    expect(inline.closest("a")).toBeNull();
    expect(inline.getAttribute("aria-disabled")).toBe("true");
  });

  it("XhsNotePreview signup link is not clickable", () => {
    render(<XhsNotePreview data={xhsNoteSample} />);
    const stub = screen.getByTestId("link-stub");
    assertLinkStubIsInert(stub);
    expectNoNavigation(stub, window.location.href);
  });

  it("CommunityMessagePreview inline placeholder is not clickable", async () => {
    const userEvent = (await import("@testing-library/user-event")).default;
    const user = userEvent.setup();
    render(<CommunityMessagePreview data={communityMessageSample} />);
    await user.click(screen.getByTestId("tier-long"));
    const token = screen.getByText("{{signup_link}}");
    expect(token.tagName).toBe("SPAN");
    expect(token.closest("a")).toBeNull();
    expect(token.getAttribute("aria-disabled")).toBe("true");
    expectNoNavigation(token as HTMLElement, window.location.href);
  });

  it("SubscribeMessagePreview link field and detail button are not clickable", () => {
    render(<SubscribeMessagePreview data={subscribeMessageSample} />);
    const stubs = screen.getAllByTestId("link-stub");
    expect(stubs.length).toBeGreaterThanOrEqual(2);
    for (const stub of stubs) {
      assertLinkStubIsInert(stub);
      expectNoNavigation(stub, window.location.href);
    }
    // The {{signup_link}} field is a stub, so no raw brace token leaks into the card.
    expect(screen.queryByText("{{signup_link}}")).toBeNull();
  });

  it("negative control: the same assertion turns red for a real anchor", () => {
    const host = document.createElement("div");
    host.innerHTML = '<a href="/signup" data-testid="link-stub" aria-disabled="true" tabindex="-1">立即报名</a>';
    const anchor = host.firstElementChild as HTMLElement;
    expect(() => assertLinkStubIsInert(anchor)).toThrow();
    expect(anchor.tagName).toBe("A");
  });
});