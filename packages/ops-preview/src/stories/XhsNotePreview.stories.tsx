import type { Meta, StoryObj } from "@storybook/react";
import { XhsNotePreview } from "../components/XhsNotePreview";
import { xhsNoteEmpty, xhsNoteLong, xhsNoteSample } from "../fixtures/samples";

const STAMP = "2026-12-09 15:00";

const meta: Meta<typeof XhsNotePreview> = {
  title: "Ops Preview/XhsNotePreview",
  component: XhsNotePreview,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "小红书笔记预览：封面占位、标题、分点正文与话题标签高亮。" } } },
};
export default meta;

type Story = StoryObj<typeof XhsNotePreview>;

/** 可读长文本：正常长度的小红书笔记。 */
export const ReadableCopy: Story = {
  args: { data: xhsNoteSample, previewedAt: STAMP },
};

/** 超长文本边界：长句要点、10 个话题标签与英文长词。 */
export const OverflowStress: Story = {
  name: "超长文本边界",
  args: { data: xhsNoteLong, previewedAt: STAMP },
};

/** 空字段边界：标题、要点与话题标签全为空。 */
export const EmptyFields: Story = {
  name: "空字段边界",
  args: { data: xhsNoteEmpty, previewedAt: STAMP },
};