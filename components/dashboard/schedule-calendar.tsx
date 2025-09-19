"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"

const todaySchedule = [
  {
    time: "9:00 AM",
    subject: "Data Structures",
    room: "A-101",
    batch: "CS-3A",
    faculty: "Dr. Rajesh Kumar",
    type: "theory",
    status: "ongoing",
  },
  {
    time: "10:00 AM",
    subject: "Database Lab",
    room: "B-205",
    batch: "CS-3A",
    faculty: "Prof. Priya Sharma",
    type: "practical",
    status: "upcoming",
  },
  {
    time: "11:15 AM",
    subject: "Calculus",
    room: "C-301",
    batch: "MATH-1A",
    faculty: "Dr. Amit Singh",
    type: "theory",
    status: "upcoming",
  },
  {
    time: "2:15 PM",
    subject: "Physics Lab",
    room: "D-102",
    batch: "PHY-2B",
    faculty: "Prof. Sarah Wilson",
    type: "practical",
    status: "scheduled",
  },
]

const upcomingEvents = [
  { date: "Tomorrow", event: "Faculty Meeting", time: "10:00 AM" },
  { date: "Dec 20", event: "Semester Exam Schedule", time: "All Day" },
  { date: "Dec 22", event: "Holiday Break Begins", time: "All Day" },
]

export function ScheduleCalendar() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "default"
      case "upcoming":
        return "secondary"
      case "scheduled":
        return "outline"
      default:
        return "outline"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "theory":
        return "bg-primary/10 text-primary"
      case "practical":
        return "bg-secondary/10 text-secondary"
      case "tutorial":
        return "bg-chart-1/10 text-chart-1"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Today's Schedule
        </CardTitle>
        <CardDescription>Current and upcoming classes for today</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Active Classes</h4>
            {todaySchedule.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className="flex flex-col items-center gap-1 min-w-0">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-medium">{item.time}</span>
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.subject}</span>
                    <Badge variant={getStatusColor(item.status)} className="text-xs">
                      {item.status}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {item.room}
                    </div>
                    <span>{item.batch}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm">{item.faculty}</span>
                    <div className={`px-2 py-1 rounded text-xs ${getTypeColor(item.type)}`}>{item.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t">
            <h4 className="text-sm font-medium">Upcoming Events</h4>
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                <div>
                  <div className="font-medium text-sm">{event.event}</div>
                  <div className="text-xs text-muted-foreground">{event.date}</div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {event.time}
                </Badge>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full bg-transparent">
            View Full Calendar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
