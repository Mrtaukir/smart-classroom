"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { TrendingUp } from "lucide-react"

const utilizationData = [
  { name: "Mon", classrooms: 85, faculty: 78, overall: 82 },
  { name: "Tue", classrooms: 92, faculty: 85, overall: 89 },
  { name: "Wed", classrooms: 88, faculty: 82, overall: 85 },
  { name: "Thu", classrooms: 95, faculty: 88, overall: 92 },
  { name: "Fri", classrooms: 90, faculty: 85, overall: 88 },
  { name: "Sat", classrooms: 65, faculty: 60, overall: 63 },
]

const weeklyTrend = [
  { week: "Week 1", utilization: 78 },
  { week: "Week 2", utilization: 82 },
  { week: "Week 3", utilization: 85 },
  { week: "Week 4", utilization: 88 },
]

export function UtilizationChart() {
  const avgUtilization = Math.round(utilizationData.reduce((sum, day) => sum + day.overall, 0) / utilizationData.length)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              Resource Utilization
              <Badge variant="secondary">{avgUtilization}% avg</Badge>
            </CardTitle>
            <CardDescription>Daily classroom and faculty utilization rates</CardDescription>
          </div>
          <div className="flex items-center gap-2 text-sm text-secondary">
            <TrendingUp className="h-4 w-4" />
            +5% from last week
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium mb-4">Daily Utilization</h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={utilizationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="classrooms" fill="hsl(var(--primary))" name="Classrooms" />
                <Bar dataKey="faculty" fill="hsl(var(--secondary))" name="Faculty" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Weekly Trend</h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="utilization"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-1))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
