import { PhoneFrame } from "./PhoneFrame";
import { LinkStub } from "./LinkStub";
import { renderWithTokens } from "./tokens";
import type { XhsNoteInput } from "../schemas/channels";

export interface XhsNotePreviewProps {
  data: XhsNoteInput;
  previewedAt?: string;
}

const RATIO_CLASS: Record<XhsNoteInput["cover"]["ratio"], string> = {
  "3:4": "ops-xhs__cover--34",
  "1:1": "ops-xhs__cover--11",
};

/** Xiaohongshu note preview: cover placeholder, title, bulleted body, highlighted hashtags. */
export function XhsNotePreview({ data, previewedAt }: XhsNotePreviewProps) {
  return (
    <PhoneFrame label="小红书笔记" previewedAt={previewedAt}>
      <article className="ops-xhs" data-testid="xhs-note">
        <div
          className={`ops-xhs__cover ${RATIO_CLASS[data.cover.ratio]}`}
          data-testid="xhs-cover"
          data-ratio={data.cover.ratio}
        >
          <span className="ops-xhs__cover-hint">{data.cover.hint || `封面图 ${data.cover.ratio}`}</span>
        </div>
        <h1 className="ops-xhs__title" data-testid="xhs-title">
          {data.title || "（标题为空）"}
        </h1>
        <ul className="ops-xhs__points" data-testid="xhs-points">
          {data.points.length === 0 ? (
            <li className="ops-xhs__point ops-xhs__point--empty">（暂无要点）</li>
          ) : (
            data.points.map((point, index) => (
              <li className="ops-xhs__point" key={`point-${index}`}>
                {point ? renderWithTokens(point) : "（空要点）"}
              </li>
            ))
          )}
        </ul>
        <div className="ops-xhs__tags" data-testid="xhs-tags">
          {data.tags.map((tag, index) => (
            <span className="ops-xhs__tag" key={`tag-${index}`} data-testid="xhs-tag">
              {renderWithTokens(`#${tag}`)}
            </span>
          ))}
        </div>
        <div className="ops-xhs__footer">
          <span className="ops-xhs__author">会员空间运营</span>
          <LinkStub label="立即报名" />
        </div>
      </article>
    </PhoneFrame>
  );
}
