"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, AlertTriangle, User, Calendar } from "lucide-react"

const recentActivities = [
  {
    id: 1,
    type: "approval",
    message: "Room change request for CS-301 approved",
    user: "Dr. Rajesh Kumar",
    time: "2 hours ago",
    status: "success",
    icon: CheckCircle,
  },
  {
    id: 2,
    type: "conflict",
    message: "Schedule conflict detected in Room A-101",
    user: "System",
    time: "4 hours ago",
    status: "warning",
    icon: AlertTriangle,
  },
  {
    id: 3,
    type: "update",
    message: "Timetable updated for Computer Science Dept.",
    user: "Admin",
    time: "6 hours ago",
    status: "info",
    icon: Calendar,
  },
  {
    id: 4,
    type: "request",
    message: "Leave request submitted by Prof. Priya Sharma",
    user: "Prof. Priya Sharma",
    time: "8 hours ago",
    status: "pending",
    icon: User,
  },
  {
    id: 5,
    type: "generation",
    message: "New timetable generated for Mathematics Dept.",
    user: "System",
    time: "1 day ago",
    status: "success",
    icon: Calendar,
  },
]

export function RecentActivities() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-secondary"
      case "warning":
        return "text-destructive"
      case "info":
        return "text-primary"
      case "pending":
        return "text-muted-foreground"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return "default"
      case "warning":
        return "destructive"
      case "info":
        return "secondary"
      case "pending":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
        <CardDescription>Latest updates and notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-3 border rounded-lg">
              <div className="flex-shrink-0">
                <activity.icon className={`h-4 w-4 ${getStatusColor(activity.status)}`} />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-sm text-foreground">{activity.message}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{activity.user}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
              <Badge variant={getStatusBadge(activity.status)} className="text-xs">
                {activity.status}
              </Badge>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Activities
        </Button>
      </CardContent>
    </Card>
  )
}
