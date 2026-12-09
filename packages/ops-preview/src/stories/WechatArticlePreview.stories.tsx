import type { Meta, StoryObj } from "@storybook/react";
import { WechatArticlePreview } from "../components/WechatArticlePreview";
import { wechatArticleEmpty, wechatArticleLong, wechatArticleSample } from "../fixtures/samples";

const STAMP = "2026-12-09 15:00";

const meta: Meta<typeof WechatArticlePreview> = {
  title: "Ops Preview/WechatArticlePreview",
  component: WechatArticlePreview,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "公众号文章预览：标题、摘要、分节正文与报名区块，渲染在 375px 手机框内并叠加未发布水印。" } } },
};
export default meta;

type Story = StoryObj<typeof WechatArticlePreview>;

/** 可读长文本：正常长度的公众号文案。 */
export const ReadableCopy: Story = {
  args: { data: wechatArticleSample, previewedAt: STAMP },
};

/** 超长文本边界：800 字以上中文串与 120 字符英文长词，用于检查 375px 下是否横向溢出。 */
export const OverflowStress: Story = {
  name: "超长文本边界",
  args: { data: wechatArticleLong, previewedAt: STAMP },
};

/** 空字段边界：标题、摘要、正文与报名文案全为空串。 */
export const EmptyFields: Story = {
  name: "空字段边界",
  args: { data: wechatArticleEmpty, previewedAt: STAMP },
};