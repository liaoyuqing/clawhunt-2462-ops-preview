import type {
  CommunityMessageInput,
  SubscribeMessageInput,
  WechatArticleInput,
  XhsNoteInput,
} from "../schemas/channels";

/** All copy below is fictional demo content for a member-space platform. */
export const wechatArticleSample: WechatArticleInput = {
  channel: "wechat_article",
  title: "十一月会员开放日｜把供应链话题聊透",
  summary:
    "本期开放日围绕会员企业的采购协同展开，现场设置了三个议题桌，报名后可在小程序内查看议程与座位。",
  sections: [
    {
      heading: "活动安排",
      paragraphs: [
        "时间定在十一月最后一个周四的下午，地点在会员空间的二层多功能厅，签到从一点半开始。",
        "上半场由三位会员企业代表分别介绍各自的采购场景，下半场按议题桌分组讨论。",
      ],
    },
    {
      heading: "报名方式",
      paragraphs: [
        "在会员端小程序点击报名按钮即可，名额按议题桌分配，满员后自动进入候补名单。",
        "报名链接：{{signup_link}}",
      ],
    },
  ],
  signup: { label: "立即报名", link: "{{signup_link}}", note: "报名参与本期开放日" },
};

export const xhsNoteSample: XhsNoteInput = {
  channel: "xhs_note",
  cover: { ratio: "3:4", hint: "封面图 3:4" },
  title: "会员空间的下午，能聊出多少合作",
  points: [
    "三家做工业耗材的会员企业，在同一个下午对接上了彼此的采购计划。",
    "议题桌的形式比大会分享更容易聊到具体细节，尤其是交期和账期。",
    "活动结束后运营同学会把对接记录整理进会员档案，下次直接复用。",
  ],
  tags: ["会员空间", "供应链协同", "线下活动", "产业资源"],
  signup: { label: "立即报名", link: "{{signup_link}}" },
};

export const communityMessageSample = {
  channel: "community_message",
  sender: "运营小助手",
  avatarText: "运",
  tier: "medium",
  text: "各位会员企业负责人，本周五下午两点在二层多功能厅有供应链协同的专题交流，现场按议题桌分组，报名通道已经开放，名额有限，报名链接{{signup_link}}，有兴趣的可以提前把想聊的问题发给我。",
  variants: {
    short: "本周五下午两点二层多功能厅有一场供应链协同交流，报名从速。",
    medium:
      "各位会员企业负责人，本周五下午两点在二层多功能厅有供应链协同的专题交流，现场按议题桌分组，报名通道已经开放，名额有限，报名链接{{signup_link}}。",
    long: "各位会员企业负责人，本周五下午两点在二层多功能厅有供应链协同的专题交流。现场按议题桌分组，每桌六到八人，由一位会员企业的采购负责人主持，前半段各自介绍本季度的采购计划与交期要求，后半段集中讨论可以合并的品类与账期安排。运营同学会在活动结束后三天内整理出对接记录，归档到各位的会员档案里，下次活动可以直接复用。报名请点击报名链接{{signup_link}}，名额有限，满员后自动进入候补名单，候补顺序以报名时间为准。如果对议题设置有建议，也可以直接在这个群里回复。",
  },
} satisfies CommunityMessageInput;

export const subscribeMessageSample: SubscribeMessageInput = {
  channel: "subscribe_message",
  title: "开放日报名成功",
  fields: [
    { label: "活动名称", value: "十一月会员开放日" },
    { label: "活动时间", value: "11 月 27 日 13:30" },
    { label: "活动地点", value: "会员空间二层多功能厅" },
    { label: "议题桌", value: "供应链协同" },
    { label: "报名人", value: "会员企业代表" },
  ],
  footer: "如需调整报名信息，请在活动开始前一天联系运营同学。",
};

export const wechatArticleLong: WechatArticleInput = {
  channel: "wechat_article",
  title:
    "会员开放日议程与报名说明：本期围绕采购协同、交期管理与账期安排展开，现场按议题桌分组讨论并形成对接记录",
  summary:
    "本期开放日的议题设置来自上一轮会员走访中集中提到的三类问题，运营团队把它们整理成三个议题桌，并邀请了在相应场景里已经跑通流程的会员企业来做主持。报名后可以在小程序内查看议程、座位与对接记录模板。",
  sections: [
    {
      heading: "议题设置与分组方式",
      paragraphs: [
        "第一桌聚焦采购协同，讨论可以合并的品类、合并后的价格与结算方式，以及如何在会员之间建立稳定的供需关系。第二桌聚焦交期管理，讨论从下单到交付的过程中，哪些节点容易出问题，以及会员之间可以怎样互相兜底。第三桌聚焦账期安排，讨论在成员之间互信的前提下，能不能把账期从三十天延长到四十五天，以及需要哪些风控动作。".repeat(
          3,
        ),
        "每一桌控制在六到八人，由一位在该场景里已经跑通流程的会员企业代表主持，运营同学做记录。讨论结束后，三桌会各自用十分钟汇报结论，形成一份可以带走的对接记录。",
      ],
    },
    {
      heading: "报名通道与候补机制",
      paragraphs: [
        "报名通过会员端小程序完成，报名链接：{{signup_link}}，链接中的名额按议题桌分配，满员后自动进入候补名单。",
        "supercalifragilisticexpialidocioussupercalifragilisticexpialidocioussupercalifragilisticexpialidocioussupercalifragilisticexpialidocious",
        "如果您希望调整议题桌，或者想带一位同事一起参加，可以在报名备注里写清楚，运营同学会在活动前一天统一确认。",
      ],
    },
    {
      heading: "现场安排",
      paragraphs: [
        "签到从一点半开始，二层多功能厅门口会设置签到台，凭报名成功页面入场。现场提供茶歇，会议结束后可以在会员空间的共享区域继续交流。",
      ],
    },
  ],
  signup: { label: "立即报名", link: "{{signup_link}}", note: "报名参与本期开放日，名额按议题桌分配" },
};

export const xhsNoteLong: XhsNoteInput = {
  channel: "xhs_note",
  cover: { ratio: "1:1", hint: "封面图 1:1" },
  title: "会员空间的下午，能聊出多少合作：一次议题桌的完整记录与复盘",
  points: [
    "三家做工业耗材的会员企业，在同一个下午对接上了彼此的采购计划，其中两家在活动结束后的第二周就签了试单。".repeat(3),
    "议题桌的形式比大会分享更容易聊到具体细节，尤其是交期和账期，很多问题在大会分享里根本不会提出来。",
    "活动结束后运营同学会把对接记录整理进会员档案，下次直接复用，不需要再从头介绍一遍背景。",
    "supercalifragilisticexpialidocioussupercalifragilisticexpialidocioussupercalifragilisticexpialidocioussupercalifragilisticexpialidocious",
  ],
  tags: ["会员空间", "供应链协同", "线下活动", "产业资源", "会员走访", "议题桌", "采购协同", "交期管理", "账期安排", "对接记录"],
  signup: { label: "立即报名", link: "{{signup_link}}" },
};

export const communityMessageLong = {
  channel: "community_message",
  sender: "运营小助手",
  avatarText: "运",
  tier: "long",
  text: "各位会员企业负责人，本周五下午两点在二层多功能厅有供应链协同的专题交流。".repeat(12),
  variants: {
    long: "各位会员企业负责人，本周五下午两点在二层多功能厅有供应链协同的专题交流。现场按议题桌分组，每桌六到八人，由一位会员企业的采购负责人主持，前半段各自介绍本季度的采购计划与交期要求，后半段集中讨论可以合并的品类与账期安排。运营同学会在活动结束后三天内整理出对接记录，归档到各位的会员档案里，下次活动可以直接复用。报名请点击报名链接{{signup_link}}，名额有限，满员后自动进入候补名单，候补顺序以报名时间为准。如果对议题设置有建议，也可以直接在这个群里回复。".repeat(
      4,
    ),
  },
} satisfies CommunityMessageInput;

export const subscribeMessageLong: SubscribeMessageInput = {
  channel: "subscribe_message",
  title: "开放日报名成功：请核对议题桌与到场时间，如需调整请提前一天联系运营",
  fields: [
    { label: "活动名称", value: "十一月会员开放日暨供应链协同专题交流" },
    {
      label: "活动说明",
      value:
        "现场按议题桌分组，每桌六到八人，前半段各自介绍本季度的采购计划与交期要求，后半段集中讨论可以合并的品类与账期安排，讨论结束后各桌用十分钟汇报结论。".repeat(
          2,
        ),
    },
    { label: "活动时间", value: "11 月 27 日 13:30 至 17:30" },
    { label: "活动地点", value: "会员空间二层多功能厅（近电梯厅一侧）" },
    { label: "报名链接", value: "{{signup_link}}" },
    {
      label: "备注",
      value: "supercalifragilisticexpialidocioussupercalifragilisticexpialidocioussupercalifragilisticexpialidocious",
    },
  ],
  footer: "如需调整报名信息，请在活动开始前一天联系运营同学，或在小程序内自助修改。",
};

export const wechatArticleEmpty: WechatArticleInput = {
  channel: "wechat_article",
  title: "",
  summary: "",
  sections: [{ heading: "", paragraphs: [] }],
  signup: { label: "", link: "{{signup_link}}", note: "" },
};

export const xhsNoteEmpty: XhsNoteInput = {
  channel: "xhs_note",
  cover: { ratio: "3:4", hint: "" },
  title: "",
  points: [],
  tags: [],
  signup: { label: "", link: "{{signup_link}}" },
};

export const communityMessageEmpty = {
  channel: "community_message",
  sender: "",
  avatarText: "",
  tier: "short",
  text: "",
  variants: { short: "", medium: "", long: "" },
} satisfies CommunityMessageInput;

export const subscribeMessageEmpty: SubscribeMessageInput = {
  channel: "subscribe_message",
  title: "",
  fields: [],
  footer: "",
};

export const longTextSamples = {
  wechatArticleLong,
  xhsNoteLong,
  communityMessageLong,
  subscribeMessageLong,
};

export const emptySamples = {
  wechatArticleEmpty,
  xhsNoteEmpty,
  communityMessageEmpty,
  subscribeMessageEmpty,
};

export const normalSamples = {
  wechatArticleSample,
  xhsNoteSample,
  communityMessageSample,
  subscribeMessageSample,
};