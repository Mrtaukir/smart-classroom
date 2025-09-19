"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  Users,
  Settings,
  BarChart3,
  Clock,
  Building,
  FileText,
  CheckSquare,
  Menu,
  X,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

interface SidebarProps {
  userRole: string
}

export function Sidebar({ userRole }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userEmail")
    router.push("/")
  }

  const menuItems = [
    { icon: BarChart3, label: "Dashboard", href: "/dashboard", roles: ["admin", "faculty", "hod", "registrar"] },
    { icon: Calendar, label: "Timetables", href: "/timetables", roles: ["admin", "faculty", "hod", "registrar"] },
    { icon: Building, label: "Classrooms", href: "/classrooms", roles: ["admin", "hod", "registrar"] },
    { icon: Users, label: "Faculty", href: "/faculty", roles: ["admin", "hod", "registrar"] },
    { icon: Clock, label: "Scheduling", href: "/scheduling", roles: ["admin", "registrar"] },
    { icon: CheckSquare, label: "Approvals", href: "/approvals", roles: ["admin", "hod", "registrar"] },
    { icon: FileText, label: "Reports", href: "/reports", roles: ["admin", "hod", "registrar"] },
    { icon: Settings, label: "Settings", href: "/settings", roles: ["admin"] },
  ]

  const filteredMenuItems = menuItems.filter((item) => item.roles.includes(userRole))

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex items-center justify-between p-4">
        {!isCollapsed && <h2 className="text-lg font-semibold text-sidebar-foreground">Smart Scheduler</h2>}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      <Separator />

      <ScrollArea className="flex-1 px-3">
        <div className="space-y-2 py-4">
          {filteredMenuItems.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              className={cn(
                "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isCollapsed && "px-2",
              )}
              onClick={() => router.push(item.href)}
            >
              <item.icon className="h-4 w-4" />
              {!isCollapsed && <span className="ml-2">{item.label}</span>}
            </Button>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      <div className="p-3">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground",
            isCollapsed && "px-2",
          )}
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          {!isCollapsed && <span className="ml-2">Logout</span>}
        </Button>
      </div>
    </div>
  )
}
