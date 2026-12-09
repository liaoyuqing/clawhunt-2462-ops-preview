import { PhoneFrame } from "./PhoneFrame";
import { LinkStub } from "./LinkStub";
import { isTokenOnly, renderWithTokens } from "./tokens";
import type { SubscribeMessageInput } from "../schemas/channels";

export interface SubscribeMessagePreviewProps {
  data: SubscribeMessageInput;
  previewedAt?: string;
}

/** WeChat subscribe-message card: one row per field, label plus value. */
export function SubscribeMessagePreview({ data, previewedAt }: SubscribeMessagePreviewProps) {
  const linkField = data.fields.find((field) => isTokenOnly(field.value));

  return (
    <PhoneFrame label="订阅消息" previewedAt={previewedAt}>
      <div className="ops-subscribe" data-testid="subscribe-message">
        <div className="ops-subscribe__head">
          <span className="ops-subscribe__badge">订阅通知</span>
          <h1 className="ops-subscribe__title" data-testid="subscribe-title">
            {data.title || "（标题为空）"}
          </h1>
        </div>
        <dl className="ops-subscribe__fields" data-testid="subscribe-fields">
          {data.fields.length === 0 ? (
            <div className="ops-subscribe__field ops-subscribe__field--empty">（暂无字段）</div>
          ) : (
            data.fields.map((field, index) => (
              <div className="ops-subscribe__field" key={`field-${index}`} data-testid="subscribe-field">
                <dt className="ops-subscribe__label" data-testid="subscribe-label">
                  {field.label || "（未命名字段）"}
                </dt>
                <dd className="ops-subscribe__value" data-testid="subscribe-value">
                  {isTokenOnly(field.value) ? (
                    <LinkStub label="立即报名" />
                  ) : field.value ? (
                    renderWithTokens(field.value)
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
            ))
          )}
        </dl>
        <p className="ops-subscribe__footer" data-testid="subscribe-footer">
          {data.footer ? renderWithTokens(data.footer) : "（无附言）"}
        </p>
        <div className="ops-subscribe__actions">
          {linkField ? null : <LinkStub label="立即报名" />}
          <LinkStub label="查看详情" />
        </div>
      </div>
    </PhoneFrame>
  );
}
