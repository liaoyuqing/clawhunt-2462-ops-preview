import type { Meta, StoryObj } from "@storybook/react";
import { CommunityMessagePreview } from "../components/CommunityMessagePreview";
import { communityMessageEmpty, communityMessageLong, communityMessageSample } from "../fixtures/samples";

const STAMP = "2026-12-09 15:00";

const meta: Meta<typeof CommunityMessagePreview> = {
  title: "Ops Preview/CommunityMessagePreview",
  component: CommunityMessagePreview,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "社群消息预览：气泡形式，可在短、中、长三档之间切换。" } } },
};
export default meta;

type Story = StoryObj<typeof CommunityMessagePreview>;

/** 可读长文本：中档正文，气泡内可直接切换到短档与长档。 */
export const ReadableCopy: Story = {
  args: { data: communityMessageSample, previewedAt: STAMP },
};

/** 超长文本边界：长档正文超过 6 行，气泡内滚动而不撑破手机框。 */
export const OverflowStress: Story = {
  name: "超长文本边界",
  args: { data: communityMessageLong, previewedAt: STAMP },
};

/** 空字段边界：三档正文全为空串。 */
export const EmptyFields: Story = {
  name: "空字段边界",
  args: { data: communityMessageEmpty, previewedAt: STAMP },
};