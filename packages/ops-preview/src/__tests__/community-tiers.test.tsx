import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CommunityMessagePreview } from "../index";
import { communityMessageSample } from "../fixtures/samples";

describe("CommunityMessagePreview tier switching", () => {
  it("defaults to the tier carried by the payload", () => {
    render(<CommunityMessagePreview data={communityMessageSample} />);
    expect(screen.getByTestId("tier-medium")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("community-bubble").textContent).toBe(communityMessageSample.variants?.medium);
  });

  it("switches short / medium / long without a page reload", async () => {
    const { unmount } = render(<CommunityMessagePreview data={communityMessageSample} />);
    const userEvent = (await import("@testing-library/user-event")).default;
    const user = userEvent.setup();

    await user.click(screen.getByTestId("tier-short"));
    expect(screen.getByTestId("tier-short")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("community-bubble").textContent).toBe(communityMessageSample.variants?.short);

    await user.click(screen.getByTestId("tier-long"));
    expect(screen.getByTestId("tier-long")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("community-bubble").textContent).toBe(communityMessageSample.variants?.long);
    expect(screen.getByTestId("community-bubble").className).toContain("ops-community__bubble--long");
    unmount();
  });

  it("reports tier changes to a controlled host", async () => {
    const seen: string[] = [];
    render(<CommunityMessagePreview data={communityMessageSample} onTierChange={(tier) => seen.push(tier)} />);
    const userEvent = (await import("@testing-library/user-event")).default;
    const user = userEvent.setup();
    await user.click(screen.getByTestId("tier-long"));
    expect(seen).toEqual(["long"]);
  });
});
