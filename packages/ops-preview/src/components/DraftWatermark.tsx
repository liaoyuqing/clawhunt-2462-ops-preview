export interface DraftWatermarkProps {
  /** Deterministic stamp text so snapshots stay stable. */
  previewedAt?: string;
}

export interface PreviewStampProps {
  previewedAt?: string;
}

const TILES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

/**
 * Semi-transparent tiled watermark over the preview area. The layer is
 * pointer-events:none so it never swallows content interaction.
 */
export function DraftWatermark() {
  return (
    <div className="ops-watermark-layer" data-testid="watermark-layer">
      <div className="ops-watermark" data-testid="watermark" aria-label="草稿预览，未发布">
        {TILES.map((index) => (
          <span className="ops-watermark__tile" key={`tile-${index}`}>
            草稿预览，未发布
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Footer stamp. It sits below the preview area in normal flow, so it is always
 * fully visible and never covers copy.
 */
export function PreviewStamp({ previewedAt = "2026-12-09 15:00" }: PreviewStampProps) {
  return (
    <div className="ops-stamp" data-testid="preview-stamp" role="note">
      <span className="ops-stamp__text">适用预览，未发布</span>
      <span className="ops-stamp__time" data-testid="preview-stamp-time">
        {previewedAt}
      </span>
    </div>
  );
}
