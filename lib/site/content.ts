import type { DailyItem, FriendLink, PortalLink, ProfileConfig } from "@/lib/site/types";

export const profile: ProfileConfig = {
  name: "yuQ",
  tagline: "记录构建、写作与生活细节的个人站点",
  bio: "你好，我是 yuQ。这个网站主要记录我在产品实现、内容整理和日常观察中的思考与实践。",
  details: "目前内容以中文为主，强调可复用经验、清晰结构和可持续更新。这里的资料会持续迭代，你可以从文章、日常和导航入口快速了解我的最新动态。",
  avatar: "/images/avatar-placeholder.svg",
  avatarAlt: "yuQ avatar placeholder",
  contacts: [
    {
      id: "email",
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com"
    },
    {
      id: "github",
      label: "GitHub",
      value: "@yuq",
      href: "https://github.com/"
    },
    {
      id: "x",
      label: "X",
      value: "@yuq_notes",
      href: "https://x.com/"
    }
  ],
  cta: [
    {
      id: "blog",
      label: "查看最新文章",
      href: "/blog"
    },
    {
      id: "daily",
      label: "进入日常时间线",
      href: "/daily"
    }
  ]
};

export const dailyItems: DailyItem[] = [
  {
    id: "2026-03-18-night",
    date: "2026-03-18",
    title: "晚上重排首页模块结构",
    summary: "把信息层级从“视觉优先”改为“信息优先”，先保证读者能快速找到更新内容。"
  },
  {
    id: "2026-03-17-writing",
    date: "2026-03-17",
    title: "整理写作流程检查清单",
    summary: "补齐发布前检查项，把封面、标签、摘要写入固定模板。",
    href: "/blog/publishing-checklist"
  },
  {
    id: "2026-03-16-reading",
    date: "2026-03-16",
    title: "晨间阅读与摘录",
    summary: "记录了两篇关于长期写作习惯的文章，并更新到下一期选题池。"
  },
  {
    id: "2026-03-15-walk",
    date: "2026-03-15",
    title: "散步时的站点改版草图",
    summary: "在便签里画了新版首页草图：个人简介、文章区、日常区三段式。"
  },
  {
    id: "2026-03-14-build",
    date: "2026-03-14",
    title: "升级构建脚本并清理样式",
    summary: "统一了按钮与卡片视觉，减少重复样式定义。"
  },
  {
    id: "2026-03-13-note",
    date: "2026-03-13",
    title: "记录内容归档规范",
    summary: "确定新文章必须包含标题、摘要、日期和封面字段。"
  }
];

export const friendLinks: FriendLink[] = [
  {
    id: "friend-01",
    name: "One Day Build",
    url: "https://example.com/",
    description: "关注独立开发与快速迭代的技术博客。",
    tags: ["技术", "独立开发"]
  },
  {
    id: "friend-02",
    name: "Paper Notes",
    url: "https://example.com/",
    description: "长期更新产品思考与阅读笔记。",
    tags: ["产品", "笔记"]
  },
  {
    id: "friend-03",
    name: "City Walk",
    url: "https://example.com/",
    description: "生活方式与城市观察主题站点。",
    tags: ["生活", "观察"]
  },
  {
    id: "friend-04",
    name: "Frontend Lab",
    url: "https://example.com/",
    description: "前端工程实践和 UI 设计实验。",
    tags: ["前端", "设计"]
  },
  {
    id: "friend-05",
    name: "Writing Craft",
    url: "https://example.com/",
    description: "写作技巧、编辑流程与发布经验。",
    tags: ["写作", "编辑"]
  },
  {
    id: "friend-06",
    name: "Ops Weekly",
    url: "https://example.com/",
    description: "偏工程化的部署、自动化和运维分享。",
    tags: ["运维", "自动化"]
  }
];

export const portalLinks: PortalLink[] = [
  {
    id: "portal-internal-blog",
    name: "文章归档",
    url: "/blog",
    kind: "internal",
    description: "查看全部发布文章与更新记录。",
    group: "站内"
  },
  {
    id: "portal-internal-about",
    name: "关于本站",
    url: "/about",
    kind: "internal",
    description: "了解项目背景和内容方向。",
    group: "站内"
  },
  {
    id: "portal-internal-daily",
    name: "日常时间线",
    url: "/daily",
    kind: "internal",
    description: "浏览最近生活记录与动态。",
    group: "站内"
  },
  {
    id: "portal-internal-friends",
    name: "好友链接",
    url: "/friends",
    kind: "internal",
    description: "查看常访问的朋友站点。",
    group: "站内"
  },
  {
    id: "portal-external-github",
    name: "GitHub",
    url: "https://github.com/",
    kind: "external",
    description: "代码托管与开源协作平台。",
    group: "外部"
  },
  {
    id: "portal-external-notion",
    name: "Notion",
    url: "https://www.notion.so/",
    kind: "external",
    description: "笔记与项目管理工具。",
    group: "外部"
  },
  {
    id: "portal-external-figma",
    name: "Figma",
    url: "https://www.figma.com/",
    kind: "external",
    description: "界面原型和协同设计平台。",
    group: "外部"
  },
  {
    id: "portal-external-rss",
    name: "RSS 阅读器",
    url: "https://feedly.com/",
    kind: "external",
    description: "聚合阅读关注站点与媒体。",
    group: "外部"
  }
];
