import { PhoneFrame } from "./PhoneFrame";
import { LinkStub } from "./LinkStub";
import { isTokenOnly, renderWithTokens } from "./tokens";
import type { WechatArticleInput } from "../schemas/channels";

export interface WechatArticlePreviewProps {
  data: WechatArticleInput;
  previewedAt?: string;
}

/** WeChat official-account article preview: title, digest, sectioned body, signup block. */
export function WechatArticlePreview({ data, previewedAt }: WechatArticlePreviewProps) {
  const signupIsToken = isTokenOnly(data.signup.link);
  return (
    <PhoneFrame label="公众号文章" previewedAt={previewedAt}>
      <article className="ops-wechat" data-testid="wechat-article">
        <h1 className="ops-wechat__title" data-testid="wechat-title">
          {data.title || "（标题为空）"}
        </h1>
        <p className="ops-wechat__meta">会员空间平台 · 运营中心</p>
        <p className="ops-wechat__summary" data-testid="wechat-summary">
          {data.summary ? renderWithTokens(data.summary) : "（暂无摘要）"}
        </p>
        <div className="ops-wechat__divider" aria-hidden="true" />
        {data.sections.map((section, index) => (
          <section className="ops-wechat__section" key={`section-${index}`} data-testid="wechat-section">
            <h2 className="ops-wechat__heading">
              <span className="ops-wechat__bar" aria-hidden="true" />
              {section.heading ? renderWithTokens(section.heading) : `第 ${index + 1} 节`}
            </h2>
            {section.paragraphs.length === 0 ? (
              <p className="ops-wechat__paragraph ops-wechat__paragraph--empty">本节暂无正文</p>
            ) : (
              section.paragraphs.map((paragraph, pIndex) => (
                <p className="ops-wechat__paragraph" key={`p-${index}-${pIndex}`}>
                  {paragraph ? renderWithTokens(paragraph) : "（空段落）"}
                </p>
              ))
            )}
          </section>
        ))}
        <div className="ops-wechat__signup" data-testid="wechat-signup">
          <p className="ops-wechat__signup-title">{data.signup.note ?? "报名参与本期活动"}</p>
          {signupIsToken ? (
            <LinkStub label="立即报名" />
          ) : (
            <LinkStub label={data.signup.label || "立即报名"} />
          )}
          {signupIsToken ? null : (
            <p className="ops-wechat__signup-link" data-testid="wechat-signup-link">
              {renderWithTokens(data.signup.link)}
            </p>
          )}
        </div>
      </article>
    </PhoneFrame>
  );
}
