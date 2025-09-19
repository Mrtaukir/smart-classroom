"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Users } from "lucide-react"

const workloadData = [
  { name: "Optimal Load", value: 65, color: "hsl(var(--secondary))" },
  { name: "Underutilized", value: 20, color: "hsl(var(--muted))" },
  { name: "Overloaded", value: 15, color: "hsl(var(--destructive))" },
]

const departmentWorkload = [
  { dept: "Computer Science", load: 92, faculty: 45 },
  { dept: "Mathematics", load: 78, faculty: 32 },
  { dept: "Physics", load: 85, faculty: 28 },
  { dept: "Chemistry", load: 73, faculty: 25 },
]

export function FacultyWorkloadChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Faculty Workload
        </CardTitle>
        <CardDescription>Distribution of faculty teaching loads</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-6">
          <div>
            <h4 className="text-sm font-medium mb-4">Workload Distribution</h4>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={120} height={120}>
                <PieChart>
                  <Pie data={workloadData} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value">
                    {workloadData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-2">
                {workloadData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {item.value}%
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium">Department Workload</h4>
            {departmentWorkload.map((dept, index) => (
              <div key={index} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span>{dept.dept}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {dept.faculty} faculty
                    </Badge>
                    <span className="font-medium">{dept.load}%</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${dept.load}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
