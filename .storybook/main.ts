import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../packages/ops-preview/src/**/*.stories.tsx"],
  addons: ["@storybook/addon-essentials"],
  framework: { name: "@storybook/react-vite", options: {} },
  docs: {},
  typescript: { reactDocgen: "react-docgen-typescript" },
};

export default config;
