"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, CheckCircle, Clock } from "lucide-react"

const conflictData = [
  { type: "Room Conflicts", count: 3, severity: "high", color: "destructive" },
  { type: "Faculty Conflicts", count: 1, severity: "medium", color: "secondary" },
  { type: "Time Conflicts", count: 2, severity: "low", color: "outline" },
]

const resolutionStats = {
  resolved: 85,
  pending: 12,
  critical: 3,
}

export function ConflictAnalysis() {
  const totalConflicts = conflictData.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Conflict Analysis
        </CardTitle>
        <CardDescription>Current scheduling conflicts and resolution status</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Total Active Conflicts</span>
          <Badge variant={totalConflicts > 5 ? "destructive" : totalConflicts > 2 ? "secondary" : "default"}>
            {totalConflicts}
          </Badge>
        </div>

        <div className="space-y-3">
          {conflictData.map((conflict, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="text-sm">{conflict.type}</div>
                <Badge variant={conflict.color as any} className="text-xs">
                  {conflict.severity}
                </Badge>
              </div>
              <Badge variant="outline">{conflict.count}</Badge>
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-4 border-t">
          <h4 className="text-sm font-medium">Resolution Progress</h4>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-secondary" />
                Resolved
              </div>
              <span>{resolutionStats.resolved}%</span>
            </div>
            <Progress value={resolutionStats.resolved} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>Pending: {resolutionStats.pending}</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <span>Critical: {resolutionStats.critical}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
