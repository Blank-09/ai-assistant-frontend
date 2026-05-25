import * as React from "react"

import { NavFavorites } from "@/components/nav-favorites"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { ChatHistory } from "@/components/chat-history"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { SparklesIcon, SearchIcon, BlocksIcon, Settings2Icon, MessageCircleQuestionIcon, ZapIcon, AudioLinesIcon, BotIcon } from "lucide-react"

// This is sample data.
const data = {
  models: [
    {
      name: "FastRTC Voice",
      logo: <AudioLinesIcon />,
      plan: "Local",
    },
    {
      name: "Gemini Pro",
      logo: <SparklesIcon />,
      plan: "Cloud",
    },
    {
      name: "Llama 3 8B",
      logo: <BotIcon />,
      plan: "Local",
    },
  ],
  navMain: [
    {
      title: "New Chat",
      url: "#",
      icon: <SparklesIcon />,
      isActive: true,
    },
    {
      title: "Search",
      url: "#",
      icon: <SearchIcon />,
    },
    {
      title: "Explore Agents",
      url: "#",
      icon: <BlocksIcon />,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: <Settings2Icon />,
    },
    {
      title: "Help & FAQ",
      url: "#",
      icon: <MessageCircleQuestionIcon />,
    },
    {
      title: "Upgrade Plan",
      url: "#",
      icon: <ZapIcon />,
    },
  ],
  favorites: [
    {
      name: "React Hooks Explanation",
      url: "#",
      emoji: "📌",
    },
    {
      name: "Python Scraping Script",
      url: "#",
      emoji: "📌",
    },
  ],
  history: [
    {
      group: "Today",
      chats: [
        { title: "Brainstorming startup ideas", url: "#" },
        { title: "Translate document to French", url: "#" },
      ],
    },
    {
      group: "Yesterday",
      chats: [
        { title: "How to fix Next.js hydration error", url: "#" },
        { title: "Dinner recipes for family", url: "#" },
      ],
    },
    {
      group: "Previous 7 Days",
      chats: [
        { title: "Workout plan for beginners", url: "#" },
        { title: "Explain quantum computing", url: "#" },
        { title: "Write a poem about space", url: "#" },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar className="border-r-0" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.models} />
        <NavMain items={data.navMain} />
      </SidebarHeader>
      <SidebarContent>
        <NavFavorites favorites={data.favorites} />
        <ChatHistory history={data.history} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
