"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Zap, Settings, Target, Clock } from "lucide-react"

interface TimetableGeneratorProps {
  onGenerate: () => void
  isGenerating: boolean
  selectedDepartment: string
  selectedSemester: string
}

export function TimetableGenerator({
  onGenerate,
  isGenerating,
  selectedDepartment,
  selectedSemester,
}: TimetableGeneratorProps) {
  const [generationParams, setGenerationParams] = useState({
    optimizationGoal: "balanced",
    maxIterations: 1000,
    allowConflicts: false,
    prioritizeUtilization: true,
    considerFacultyPreferences: true,
    balanceWorkload: true,
  })
  const [progress, setProgress] = useState(0)

  React.useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + Math.random() * 15
        })
      }, 200)
      return () => clearInterval(interval)
    } else {
      setProgress(0)
    }
  }, [isGenerating])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Generation Parameters
          </CardTitle>
          <CardDescription>Configure the timetable generation algorithm</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="optimizationGoal">Optimization Goal</Label>
              <Select
                value={generationParams.optimizationGoal}
                onValueChange={(value) => setGenerationParams((prev) => ({ ...prev, optimizationGoal: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="balanced">Balanced Optimization</SelectItem>
                  <SelectItem value="utilization">Maximize Room Utilization</SelectItem>
                  <SelectItem value="faculty">Minimize Faculty Conflicts</SelectItem>
                  <SelectItem value="student">Optimize Student Experience</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxIterations">Maximum Iterations</Label>
              <Input
                id="maxIterations"
                type="number"
                value={generationParams.maxIterations}
                onChange={(e) =>
                  setGenerationParams((prev) => ({ ...prev, maxIterations: Number.parseInt(e.target.value) }))
                }
                min="100"
                max="10000"
                step="100"
              />
              <p className="text-xs text-muted-foreground">Higher values may produce better results but take longer</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium">Optimization Preferences</h4>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="prioritizeUtilization"
                  checked={generationParams.prioritizeUtilization}
                  onCheckedChange={(checked) =>
                    setGenerationParams((prev) => ({ ...prev, prioritizeUtilization: !!checked }))
                  }
                />
                <Label htmlFor="prioritizeUtilization" className="text-sm">
                  Prioritize classroom utilization
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="considerFacultyPreferences"
                  checked={generationParams.considerFacultyPreferences}
                  onCheckedChange={(checked) =>
                    setGenerationParams((prev) => ({ ...prev, considerFacultyPreferences: !!checked }))
                  }
                />
                <Label htmlFor="considerFacultyPreferences" className="text-sm">
                  Consider faculty preferences
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="balanceWorkload"
                  checked={generationParams.balanceWorkload}
                  onCheckedChange={(checked) =>
                    setGenerationParams((prev) => ({ ...prev, balanceWorkload: !!checked }))
                  }
                />
                <Label htmlFor="balanceWorkload" className="text-sm">
                  Balance faculty workload
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="allowConflicts"
                  checked={generationParams.allowConflicts}
                  onCheckedChange={(checked) => setGenerationParams((prev) => ({ ...prev, allowConflicts: !!checked }))}
                />
                <Label htmlFor="allowConflicts" className="text-sm">
                  Allow minor conflicts (not recommended)
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Generation Status
          </CardTitle>
          <CardDescription>Current generation progress and settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Target Department:</span>
                <Badge variant="outline">{selectedDepartment === "all" ? "All Departments" : selectedDepartment}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Target Semester:</span>
                <Badge variant="outline">
                  {selectedSemester === "all" ? "All Semesters" : `Semester ${selectedSemester}`}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Optimization Goal:</span>
                <Badge variant="secondary">{generationParams.optimizationGoal}</Badge>
              </div>
            </div>
          </div>

          {isGenerating && (
            <div className="space-y-4">
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Generation Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="w-full" />
                <p className="text-xs text-muted-foreground">
                  {progress < 30
                    ? "Analyzing constraints..."
                    : progress < 60
                      ? "Optimizing schedule..."
                      : progress < 90
                        ? "Resolving conflicts..."
                        : "Finalizing timetable..."}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <Separator />
            <div className="space-y-3">
              <h4 className="font-medium flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Algorithm Settings
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Max Iterations:</span>
                  <div className="font-medium">{generationParams.maxIterations.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Preferences:</span>
                  <div className="font-medium">
                    {[
                      generationParams.prioritizeUtilization && "Utilization",
                      generationParams.considerFacultyPreferences && "Faculty",
                      generationParams.balanceWorkload && "Balance",
                    ]
                      .filter(Boolean)
                      .join(", ") || "None"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Button onClick={onGenerate} disabled={isGenerating} className="w-full" size="lg">
            {isGenerating ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Generating Timetable...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Generate Optimized Timetable
              </div>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
