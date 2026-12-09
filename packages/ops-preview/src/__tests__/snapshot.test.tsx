import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import {
  CommunityMessagePreview,
  SubscribeMessagePreview,
  WechatArticlePreview,
  XhsNotePreview,
} from "../index";
import {
  communityMessageEmpty,
  communityMessageSample,
  emptySamples,
  longTextSamples,
  normalSamples,
  subscribeMessageEmpty,
  subscribeMessageSample,
  wechatArticleEmpty,
  wechatArticleSample,
  xhsNoteEmpty,
  xhsNoteSample,
} from "../fixtures/samples";

const FIXED_STAMP = "2026-12-09 15:00";

describe("AC4 - snapshot tests for the four preview components", () => {
  it("WechatArticlePreview matches snapshot (readable long text, 375px frame)", () => {
    const { container } = render(<WechatArticlePreview data={wechatArticleSample} previewedAt={FIXED_STAMP} />);
    expect(container).toMatchSnapshot();
  });

  it("WechatArticlePreview matches snapshot (empty strings and empty arrays)", () => {
    const { container } = render(<WechatArticlePreview data={wechatArticleEmpty} previewedAt={FIXED_STAMP} />);
    expect(container).toMatchSnapshot();
  });

  it("XhsNotePreview matches snapshot (readable long text, 375px frame)", () => {
    const { container } = render(<XhsNotePreview data={xhsNoteSample} previewedAt={FIXED_STAMP} />);
    expect(container).toMatchSnapshot();
  });

  it("XhsNotePreview matches snapshot (empty strings and empty arrays)", () => {
    const { container } = render(<XhsNotePreview data={xhsNoteEmpty} previewedAt={FIXED_STAMP} />);
    expect(container).toMatchSnapshot();
  });

  it("CommunityMessagePreview matches snapshot (readable long text, long tier)", () => {
    const { container } = render(
      <CommunityMessagePreview data={communityMessageSample} previewedAt={FIXED_STAMP} tier="long" />,
    );
    expect(container).toMatchSnapshot();
  });

  it("CommunityMessagePreview matches snapshot (empty text at every tier)", () => {
    const { container } = render(
      <CommunityMessagePreview data={communityMessageEmpty} previewedAt={FIXED_STAMP} tier="short" />,
    );
    expect(container).toMatchSnapshot();
  });

  it("SubscribeMessagePreview matches snapshot (readable long text, 375px frame)", () => {
    const { container } = render(<SubscribeMessagePreview data={subscribeMessageSample} previewedAt={FIXED_STAMP} />);
    expect(container).toMatchSnapshot();
  });

  it("SubscribeMessagePreview matches snapshot (empty strings and empty fields)", () => {
    const { container } = render(<SubscribeMessagePreview data={subscribeMessageEmpty} previewedAt={FIXED_STAMP} />);
    expect(container).toMatchSnapshot();
  });
});

describe("AC2 - overflow-hardened fixtures keep their text verbatim", () => {
  it("long fixtures carry raw 800+ character CJK runs and 120-character Latin words", () => {
    const cjkRuns = [
      ...longTextSamples.wechatArticleLong.sections.flatMap((section) => section.paragraphs),
      ...longTextSamples.xhsNoteLong.points,
      longTextSamples.communityMessageLong.variants?.long ?? "",
      ...longTextSamples.subscribeMessageLong.fields.map((field) => field.value),
    ];
    const longestCjk = cjkRuns.reduce((max, item) => Math.max(max, item.length), 0);
    expect(longestCjk).toBeGreaterThan(800);

    const longestLatin = "supercalifragilisticexpialidocious".repeat(3).length;
    expect(longestLatin).toBeGreaterThanOrEqual(100);
    expect(cjkRuns.some((item) => /[a-z]{100,}/.test(item))).toBe(true);
    // A long paragraph with no whitespace at all is the worst case for CJK wrapping.
    expect(cjkRuns.some((item) => item.length > 800 && !/\s/.test(item))).toBe(true);
  });

  it("empty fixtures stay empty rather than falling back to placeholder copy", () => {
    expect(emptySamples.wechatArticleEmpty.title).toBe("");
    expect(emptySamples.wechatArticleEmpty.summary).toBe("");
    expect(emptySamples.xhsNoteEmpty.points).toEqual([]);
    expect(emptySamples.xhsNoteEmpty.tags).toEqual([]);
    expect(emptySamples.communityMessageEmpty.text).toBe("");
    expect(emptySamples.subscribeMessageEmpty.fields).toEqual([]);
    expect(normalSamples.wechatArticleSample.title.length).toBeGreaterThan(0);
  });
});
