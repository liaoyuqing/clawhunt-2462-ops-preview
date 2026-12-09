import { CommunityMessagePreview } from "./CommunityMessagePreview";
import { SubscribeMessagePreview } from "./SubscribeMessagePreview";
import { WechatArticlePreview } from "./WechatArticlePreview";
import { XhsNotePreview } from "./XhsNotePreview";
import type { ChannelCopy } from "../schemas/channels";

export interface ChannelPreviewProps {
  data: ChannelCopy;
  previewedAt?: string;
}

/** Single entry point for a review page: pick the preview by the channel field. */
export function ChannelPreview({ data, previewedAt }: ChannelPreviewProps) {
  switch (data.channel) {
    case "wechat_article":
      return <WechatArticlePreview data={data} previewedAt={previewedAt} />;
    case "xhs_note":
      return <XhsNotePreview data={data} previewedAt={previewedAt} />;
    case "community_message":
      return <CommunityMessagePreview data={data} previewedAt={previewedAt} />;
    case "subscribe_message":
      return <SubscribeMessagePreview data={data} previewedAt={previewedAt} />;
    default:
      return null;
  }
}
