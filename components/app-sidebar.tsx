"use client"

import * as React from "react"
import {
  ReceiptText,
  Users,
  DollarSign,
  Settings2,
  PieChart,
  Map,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// Sample data
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    { name: "Acme Inc", logo: PieChart, plan: "Enterprise" },
    { name: "Acme Corp.", logo: Map, plan: "Startup" },
  ],
  navMain: [
    {
      title: "Invoices",
      url: "#",
      icon: ReceiptText,
      isActive: true,
      items: [
        { title: "All Invoices", url: "#" },
        { title: "Create Invoice", url: "#" },
        { title: "Recurring Invoices", url: "#" },
      ],
    },
    {
      title: "Workers",
      url: "#",
      icon: Users,
      items: [
        { title: "All Workers", url: "/dashboard/workers" },
        { title: "Add Worker", url: "/dashboard/workers/add-worker" },
        { title: "Worker Reports", url: "/dashboard/workers/report" },
      ],
    },
    {
      title: "Payroll",
      url: "#",
      icon: DollarSign,
      items: [
        { title: "Payroll Overview", url: "#" },
        { title: "Run Payroll", url: "#" },
        { title: "Payroll Settings", url: "#" },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        { title: "Company", url: "#" },
        { title: "Billing", url: "#" },
        { title: "Taxes", url: "#" },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
