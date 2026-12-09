import "./styles.css";

export { WechatArticlePreview } from "./components/WechatArticlePreview";
export type { WechatArticlePreviewProps } from "./components/WechatArticlePreview";
export { XhsNotePreview } from "./components/XhsNotePreview";
export type { XhsNotePreviewProps } from "./components/XhsNotePreview";
export { CommunityMessagePreview } from "./components/CommunityMessagePreview";
export type { CommunityMessagePreviewProps } from "./components/CommunityMessagePreview";
export { SubscribeMessagePreview } from "./components/SubscribeMessagePreview";
export type { SubscribeMessagePreviewProps } from "./components/SubscribeMessagePreview";

export { PhoneFrame } from "./components/PhoneFrame";
export type { PhoneFrameProps } from "./components/PhoneFrame";
export { DraftWatermark, PreviewStamp } from "./components/DraftWatermark";
export type { DraftWatermarkProps, PreviewStampProps } from "./components/DraftWatermark";
export { LinkStub } from "./components/LinkStub";
export type { LinkStubProps } from "./components/LinkStub";

export { ChannelPreview } from "./components/ChannelPreview";
export type { ChannelPreviewProps } from "./components/ChannelPreview";

export {
  channelCopySchema,
  wechatArticleSchema,
  xhsNoteSchema,
  communityMessageSchema,
  subscribeMessageSchema,
  communityTiers,
  LINK_VARIABLES,
  parseChannelCopy,
  safeParseChannelCopy,
} from "./schemas/channels";
export type {
  ChannelCopy,
  ChannelKind,
  WechatArticleInput,
  XhsNoteInput,
  CommunityMessageInput,
  CommunityTier,
  SubscribeMessageInput,
} from "./schemas/channels";