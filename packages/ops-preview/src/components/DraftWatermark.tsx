export interface DraftWatermarkProps {
  /** Deterministic stamp text so snapshots stay stable. */
  previewedAt?: string;
}

export interface PreviewStampProps {
  previewedAt?: string;
}

/** The single approved watermark phrase required by the acceptance criteria. */
export const WATERMARK_TEXT = "草稿预览，未发布";

const TILES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

/**
 * Semi-transparent tiled watermark over the preview area. The layer is
 * pointer-events:none so it never swallows content interaction.
 */
export function DraftWatermark() {
  return (
    <div className="ops-watermark-layer" data-testid="watermark-layer">
      <div className="ops-watermark" data-testid="watermark" aria-label={WATERMARK_TEXT}>
        {TILES.map((index) => (
          <span className="ops-watermark__tile" key={`tile-${index}`}>
            {WATERMARK_TEXT}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Footer stamp. It sits below the preview area in normal flow, so it is always
 * fully visible and never covers copy. It repeats the single approved wording
 * ("草稿预览，未发布") so the whole preview carries exactly one watermark phrase.
 */
export function PreviewStamp({ previewedAt = "2026-12-09 15:00" }: PreviewStampProps) {
  return (
    <div className="ops-stamp" data-testid="preview-stamp" role="note">
      <span className="ops-stamp__text">{WATERMARK_TEXT}</span>
      <span className="ops-stamp__time" data-testid="preview-stamp-time">
        {previewedAt}
      </span>
    </div>
  );
}
