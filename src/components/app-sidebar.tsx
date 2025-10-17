import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

// import { Home, Settings, Users, ChevronDown } from "lucide-react";
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarHeader,
// } from "@/components/ui/sidebar";
// import { NavLink } from "react-router-dom";
// import { cn } from "@/lib/utils";
// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "@/components/ui/collapsible";
// import { useState } from "react";

// const menuItems = [
//   { label: "Dashboard", icon: Home, path: "/dashboard" },
//   { label: "Settings", icon: Settings, path: "/settings" },
// ];

// export function AppSidebar() {
//   const [openUsers, setOpenUsers] = useState(false);

//   return (
//     <Sidebar>
//       <SidebarHeader>
//         <h1 className="text-lg font-bold px-3">Bellmonie</h1>
//       </SidebarHeader>

//       <SidebarContent className="space-y-1">
//         {/* Regular Items */}
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               cn(
//                 "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
//                 isActive
//                   ? "bg-primary text-white"
//                   : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//               )
//             }
//           >
//             <item.icon className="w-5 h-5" />
//             <span>{item.label}</span>
//           </NavLink>
//         ))}

//         {/* Dropdown Item */}
//         <Collapsible open={openUsers} onOpenChange={setOpenUsers}>
//           <CollapsibleTrigger
//             className={cn(
//               "flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-colors",
//               "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//             )}
//           >
//             <div className="flex items-center gap-3">
//               <Users className="w-5 h-5" />
//               <span>Users</span>
//             </div>
//             <ChevronDown
//               className={cn(
//                 "w-4 h-4 transition-transform",
//                 openUsers ? "rotate-180" : ""
//               )}
//             />
//           </CollapsibleTrigger>

//           <CollapsibleContent className="pl-10 mt-1 space-y-1">
//             <NavLink
//               to="/users/all"
//               className={({ isActive }) =>
//                 cn(
//                   "block rounded-md px-3 py-2 text-sm transition-colors",
//                   isActive
//                     ? "bg-primary text-white"
//                     : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
//                 )
//               }
//             >
//               All Users
//             </NavLink>

//             <NavLink
//               to="/users/add"
//               className={({ isActive }) =>
//                 cn(
//                   "block rounded-md px-3 py-2 text-sm transition-colors",
//                   isActive
//                     ? "bg-primary text-white"
//                     : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
//                 )
//               }
//             >
//               Add User
//             </NavLink>
//           </CollapsibleContent>
//         </Collapsible>
//       </SidebarContent>

//       <div className="mt-auto p-3 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500">
//         v1.0.0
//       </div>
//     </Sidebar>
//   );
// }
