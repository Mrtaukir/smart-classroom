"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building, Users, Calendar, TrendingUp } from "lucide-react"

interface DepartmentOverviewProps {
  userRole: string
}

const departmentData = [
  {
    name: "Computer Science",
    students: 240,
    faculty: 45,
    classes: 156,
    utilization: 92,
    status: "optimal",
  },
  {
    name: "Mathematics",
    students: 180,
    faculty: 32,
    classes: 98,
    utilization: 78,
    status: "good",
  },
  {
    name: "Physics",
    students: 160,
    faculty: 28,
    classes: 84,
    utilization: 85,
    status: "optimal",
  },
  {
    name: "Chemistry",
    students: 140,
    faculty: 25,
    classes: 72,
    utilization: 73,
    status: "needs-attention",
  },
]

export function DepartmentOverview({ userRole }: DepartmentOverviewProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "default"
      case "good":
        return "secondary"
      case "needs-attention":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "optimal":
        return "Optimal"
      case "good":
        return "Good"
      case "needs-attention":
        return "Needs Attention"
      default:
        return "Unknown"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5 text-primary" />
          Department Overview
        </CardTitle>
        <CardDescription>Performance metrics across all departments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {departmentData.map((dept, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">{dept.name}</h4>
                <Badge variant={getStatusColor(dept.status)}>{getStatusText(dept.status)}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{dept.students}</div>
                    <div className="text-muted-foreground">Students</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{dept.faculty}</div>
                    <div className="text-muted-foreground">Faculty</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{dept.classes}</div>
                    <div className="text-muted-foreground">Classes</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-secondary" />
                  <span>Utilization: {dept.utilization}%</span>
                </div>
                {(userRole === "admin" || userRole === "hod") && (
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
