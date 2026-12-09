import type { CSSProperties, ReactNode } from "react";
import { DraftWatermark, PreviewStamp } from "./DraftWatermark";

export interface PhoneFrameProps {
  children: ReactNode;
  /** Fixed frame width in CSS pixels. The mobile preview spec pins this to 375px. */
  width?: number;
  label?: string;
  previewedAt?: string;
}

/**
 * Every preview component is wrapped in this frame internally, so a host page
 * cannot render the copy without the 375px viewport constraint and the watermark.
 */
export function PhoneFrame({ children, width = 375, label, previewedAt }: PhoneFrameProps) {
  const style: CSSProperties = { width: `${width}px`, maxWidth: `${width}px` };
  return (
    <div className="ops-frame" style={style} data-testid="phone-frame" data-frame-width={width}>
      <div className="ops-frame__statusbar">
        <span className="ops-frame__label">{label ?? "渠道预览"}</span>
        <span className="ops-frame__dots">&#9679;&#9679;&#9679;</span>
      </div>
      <div className="ops-frame__screen">
        <div className="ops-frame__content">{children}</div>
        <DraftWatermark />
      </div>
      <PreviewStamp previewedAt={previewedAt} />
    </div>
  );
}
