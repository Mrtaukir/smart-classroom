"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface TimetableEntry {
  id: string
  day: string
  timeSlot: string
  subject: string
  faculty: string
  room: string
  batch: string
  type: "theory" | "practical" | "tutorial"
}

interface TimetableViewerProps {
  entries: TimetableEntry[]
}

export function TimetableViewer({ entries }: TimetableViewerProps) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const timeSlots = ["9:00-10:00", "10:00-11:00", "11:15-12:15", "12:15-1:15", "2:15-3:15", "3:15-4:15"]

  const getEntryForSlot = (day: string, timeSlot: string) => {
    return entries.find((entry) => entry.day === day && entry.timeSlot === timeSlot)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "theory":
        return "default"
      case "practical":
        return "secondary"
      case "tutorial":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Timetable</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">Time</TableHead>
                {days.map((day) => (
                  <TableHead key={day} className="text-center min-w-32">
                    {day}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {timeSlots.map((timeSlot) => (
                <TableRow key={timeSlot}>
                  <TableCell className="font-medium text-sm">{timeSlot}</TableCell>
                  {days.map((day) => {
                    const entry = getEntryForSlot(day, timeSlot)
                    return (
                      <TableCell key={`${day}-${timeSlot}`} className="p-2">
                        {entry ? (
                          <div className="space-y-1">
                            <div className="font-medium text-sm">{entry.subject}</div>
                            <div className="text-xs text-muted-foreground">{entry.faculty}</div>
                            <div className="text-xs text-muted-foreground">{entry.room}</div>
                            <Badge variant={getTypeColor(entry.type)} className="text-xs">
                              {entry.type}
                            </Badge>
                          </div>
                        ) : (
                          <div className="text-center text-muted-foreground text-xs">Free</div>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
