import { NavSection } from "../types"

export const HuimaClawNav: NavSection[] = [
  {
    title: "HuimaClaw",
    links: [
      { href: "/huimaclaw/overview", children: "Overview" },
      { href: "/huimaclaw/dashboard", children: "Dashboard" },
      { href: "/huimaclaw/pre-installed-software", children: "Pre-installed Software" },
      { href: "/huimaclaw/end-to-end", children: "End to End Config" },
      {
        href: "/huimaclaw/control-ui/overview",
        children: "Control UI",
        subLinks: [
          { href: "/huimaclaw/control-ui/overview", children: "Overview" },
          { href: "/huimaclaw/control-ui/changing-models", children: "Changing Models" },
          { href: "/huimaclaw/control-ui/exec-approvals", children: "Exec Approvals" },
          { href: "/huimaclaw/control-ui/version-pinning", children: "Version Pinning" },
        ],
      },
      {
        href: "/huimaclaw/chat-platforms",
        children: "Chat Platforms",
        subLinks: [
          { href: "/huimaclaw/chat-platforms", children: "Overview" },
          { href: "/huimaclaw/chat-platforms/telegram", children: "Telegram" },
          { href: "/huimaclaw/chat-platforms/discord", children: "Discord" },
          { href: "/huimaclaw/chat-platforms/slack", children: "Slack" },
        ],
      },
      {
        href: "/huimaclaw/development-tools",
        children: "Development Tools",
        subLinks: [
          { href: "/huimaclaw/development-tools", children: "Overview" },
          { href: "/huimaclaw/development-tools/github", children: "GitHub" },
          { href: "/huimaclaw/development-tools/google", children: "Google Workspace" },
        ],
      },
      {
        href: "/huimaclaw/triggers",
        children: "Triggers",
        subLinks: [
          { href: "/huimaclaw/triggers", children: "Overview" },
          { href: "/huimaclaw/triggers/webhooks", children: "Webhooks" },
          { href: "/huimaclaw/triggers/scheduled", children: "Scheduled" },
        ],
      },
      {
        href: "/huimaclaw/tools",
        children: "Tools",
        subLinks: [
          { href: "/huimaclaw/tools", children: "Overview" },
          { href: "/huimaclaw/tools/1password", children: "1Password" },
          { href: "/huimaclaw/tools/brave-search", children: "Brave Search" },
          { href: "/huimaclaw/tools/agentcard", children: "AgentCard" },
        ],
      },
      {
        href: "/huimaclaw/troubleshooting/common-questions",
        children: "Troubleshooting",
        subLinks: [
          { href: "/huimaclaw/troubleshooting/common-questions", children: "Common Questions" },
          { href: "/huimaclaw/troubleshooting/gateway-process", children: "Gateway Process States" },
          { href: "/huimaclaw/troubleshooting/architecture", children: "Architecture Notes" },
        ],
      },
      {
        href: "/huimaclaw/faq/general",
        children: "FAQ",
        subLinks: [
          { href: "/huimaclaw/faq/general", children: "General" },
          { href: "/huimaclaw/faq/pricing", children: "Pricing" },
        ],
      },
    ],
  },
]
