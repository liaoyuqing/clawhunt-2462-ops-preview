import { ChannelPreview } from "../../packages/ops-preview/src/index";
import type { ChannelCopy } from "../../packages/ops-preview/src/index";
import {
  communityMessageEmpty,
  communityMessageLong,
  communityMessageSample,
  subscribeMessageEmpty,
  subscribeMessageLong,
  subscribeMessageSample,
  wechatArticleEmpty,
  wechatArticleLong,
  wechatArticleSample,
  xhsNoteEmpty,
  xhsNoteLong,
  xhsNoteSample,
} from "../../packages/ops-preview/src/fixtures/samples";

const CASES: Record<string, Record<string, ChannelCopy>> = {
  wechat: { readable: wechatArticleSample, long: wechatArticleLong, empty: wechatArticleEmpty },
  xhs: { readable: xhsNoteSample, long: xhsNoteLong, empty: xhsNoteEmpty },
  community: { readable: communityMessageSample, long: communityMessageLong, empty: communityMessageEmpty },
  subscribe: { readable: subscribeMessageSample, long: subscribeMessageLong, empty: subscribeMessageEmpty },
};

/**
 * Screenshot harness. The query string picks a channel, a fixture and an optional probe:
 * index.html?component=wechat&case=long
 * index.html?component=wechat&case=readable&probe=overflow   (deliberately broken control)
 */
export function App() {
  const params = new URLSearchParams(window.location.search);
  const component = params.get("component") ?? "wechat";
  const caseName = params.get("case") ?? "readable";
  const probe = params.get("probe");
  const data = CASES[component]?.[caseName];

  if (!data) {
    return <p data-testid="unknown-case">unknown component or case: {component}/{caseName}</p>;
  }

  return (
    <main className="demo-stage" data-component={component} data-case={caseName} data-probe={probe ?? "none"}>
      <section className="demo-column" data-testid="preview-column">
        <ChannelPreview data={data} previewedAt="2026-12-09 15:00" />
      </section>
      {probe === "overflow" ? (
        <div data-testid="overflow-probe" style={{ width: 900, height: 40, background: "#ffd6d6", flex: "0 0 auto" }}>
          反向对照：故意撑破容器的 900px 区块
        </div>
      ) : null}
    </main>
  );
}
