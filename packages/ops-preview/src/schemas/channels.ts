import { z } from "zod";

/** Link variables that channel copy may embed, e.g. {{signup_link}}. */
export const LINK_VARIABLES = ["signup_link"] as const;
export type LinkVariable = (typeof LINK_VARIABLES)[number];

export const wechatSectionSchema = z.object({
  heading: z.string(),
  paragraphs: z.array(z.string()),
});

export const wechatArticleSchema = z.object({
  channel: z.literal("wechat_article"),
  title: z.string(),
  summary: z.string(),
  sections: z.array(wechatSectionSchema),
  signup: z.object({
    label: z.string(),
    link: z.string(),
    note: z.string().optional(),
  }),
});
export type WechatArticleInput = z.infer<typeof wechatArticleSchema>;

export const xhsNoteSchema = z.object({
  channel: z.literal("xhs_note"),
  cover: z.object({
    ratio: z.enum(["3:4", "1:1"]),
    hint: z.string(),
  }),
  title: z.string(),
  points: z.array(z.string()),
  tags: z.array(z.string()),
  signup: z.object({ label: z.string(), link: z.string() }).optional(),
});
export type XhsNoteInput = z.infer<typeof xhsNoteSchema>;

export const communityTiers = ["short", "medium", "long"] as const;
export type CommunityTier = (typeof communityTiers)[number];

export const communityMessageSchema = z.object({
  channel: z.literal("community_message"),
  sender: z.string(),
  avatarText: z.string(),
  tier: z.enum(communityTiers),
  text: z.string(),
  variants: z
    .object({
      short: z.string().optional(),
      medium: z.string().optional(),
      long: z.string().optional(),
    })
    .optional(),
});
export type CommunityMessageInput = z.infer<typeof communityMessageSchema>;

export const subscribeMessageSchema = z.object({
  channel: z.literal("subscribe_message"),
  title: z.string(),
  fields: z.array(z.object({ label: z.string(), value: z.string() })),
  footer: z.string(),
});
export type SubscribeMessageInput = z.infer<typeof subscribeMessageSchema>;

export const channelCopySchema = z.discriminatedUnion("channel", [
  wechatArticleSchema,
  xhsNoteSchema,
  communityMessageSchema,
  subscribeMessageSchema,
]);
export type ChannelCopy = z.infer<typeof channelCopySchema>;
export type ChannelKind = ChannelCopy["channel"];

export function parseChannelCopy(raw: unknown): ChannelCopy {
  return channelCopySchema.parse(raw);
}

export function safeParseChannelCopy(raw: unknown) {
  return channelCopySchema.safeParse(raw);
}
