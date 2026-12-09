import type { Preview } from "@storybook/react";
import "../packages/ops-preview/src/styles.css";

/** fullscreen keeps the iframe body exactly as wide as the frame, so 375px checks are exact. */
const preview: Preview = {
  parameters: {
    controls: { expanded: false },
    layout: "fullscreen",
    backgrounds: { default: "light", values: [{ name: "light", value: "#f0f2f5" }] },
  },
};

export default preview;