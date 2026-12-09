import { useState } from "react";
import { PhoneFrame } from "./PhoneFrame";
import { LinkStub } from "./LinkStub";
import { hasToken, renderWithTokens } from "./tokens";
import type { CommunityMessageInput, CommunityTier } from "../schemas/channels";

export interface CommunityMessagePreviewProps {
  data: CommunityMessageInput;
  previewedAt?: string;
  /** Optional controlled tier; when omitted the component keeps its own state. */
  tier?: CommunityTier;
  onTierChange?: (tier: CommunityTier) => void;
}

const TIER_LABEL: Record<CommunityTier, string> = {
  short: "短",
  medium: "中",
  long: "长",
};

const TIER_ORDER: CommunityTier[] = ["short", "medium", "long"];

/**
 * Community chat bubble preview. The three tiers are switchable in the preview so
 * reviewers can check the same message at short, medium and long lengths.
 */
export function CommunityMessagePreview({
  data,
  previewedAt,
  tier,
  onTierChange,
}: CommunityMessagePreviewProps) {
  const [internalTier, setInternalTier] = useState<CommunityTier>(data.tier);
  const activeTier = tier ?? internalTier;

  const pick = (next: CommunityTier) => {
    setInternalTier(next);
    onTierChange?.(next);
  };

  const body = data.variants?.[activeTier] ?? data.text;
  // The signup stub appears whenever the visible tier still carries a link variable.
  const showsSignup = hasToken(body ?? "");

  return (
    <PhoneFrame label="社群消息" previewedAt={previewedAt}>
      <div className="ops-community" data-testid="community-message">
        <div className="ops-community__tiers" role="group" aria-label="文案长度档位">
          {TIER_ORDER.map((item) => (
            <button
              type="button"
              key={item}
              data-tier={item}
              data-testid={`tier-${item}`}
              aria-pressed={item === activeTier}
              className={`ops-community__tier ${item === activeTier ? "is-active" : ""}`}
              onClick={() => pick(item)}
            >
              {TIER_LABEL[item]}
            </button>
          ))}
        </div>
        <div className="ops-community__row">
          <div className="ops-community__avatar" aria-hidden="true" data-testid="community-avatar">
            {(data.avatarText || "群").slice(0, 1)}
          </div>
          <div className="ops-community__body">
            <span className="ops-community__sender" data-testid="community-sender">
              {data.sender || "（未署名）"}
            </span>
            <div className={`ops-community__bubble ops-community__bubble--${activeTier}`} data-testid="community-bubble">
              {body ? renderWithTokens(body) : "（消息为空）"}
            </div>
          </div>
        </div>
        {showsSignup ? (
          <div className="ops-community__signup" data-testid="community-signup">
            <span className="ops-community__signup-hint">报名入口</span>
            <LinkStub label="立即报名" />
          </div>
        ) : null}
      </div>
    </PhoneFrame>
  );
}