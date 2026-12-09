import type { Meta, StoryObj } from "@storybook/react";
import { SubscribeMessagePreview } from "../components/SubscribeMessagePreview";
import { subscribeMessageEmpty, subscribeMessageLong, subscribeMessageSample } from "../fixtures/samples";

const STAMP = "2026-12-09 15:00";

const meta: Meta<typeof SubscribeMessagePreview> = {
  title: "Ops Preview/SubscribeMessagePreview",
  component: SubscribeMessagePreview,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "订阅消息卡片预览：逐字段展示 label 与值，底部附言与查看详情按钮。" } } },
};
export default meta;

type Story = StoryObj<typeof SubscribeMessagePreview>;

/** 可读长文本：五个字段的报名成功通知。 */
export const ReadableCopy: Story = {
  args: { data: subscribeMessageSample, previewedAt: STAMP },
};

/** 超长文本边界：长字段值、长标题与英文长词。 */
export const OverflowStress: Story = {
  name: "超长文本边界",
  args: { data: subscribeMessageLong, previewedAt: STAMP },
};

/** 空字段边界：标题、字段数组与附言全为空。 */
export const EmptyFields: Story = {
  name: "空字段边界",
  args: { data: subscribeMessageEmpty, previewedAt: STAMP },
};