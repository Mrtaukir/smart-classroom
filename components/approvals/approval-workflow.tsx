"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, User, ArrowRight } from "lucide-react"

interface WorkflowStep {
  id: string
  title: string
  description: string
  assignee: string
  status: "completed" | "active" | "pending"
  completedAt?: string
  estimatedTime?: string
}

interface ApprovalWorkflowProps {
  requestId: string
  requestType: string
  steps: WorkflowStep[]
}

export function ApprovalWorkflow({ requestId, requestType, steps }: ApprovalWorkflowProps) {
  const completedSteps = steps.filter((step) => step.status === "completed").length
  const totalSteps = steps.length
  const progress = (completedSteps / totalSteps) * 100

  const getStepIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "active":
        return <Clock className="h-4 w-4 text-secondary" />
      case "pending":
        return <User className="h-4 w-4 text-muted-foreground" />
      default:
        return <User className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStepColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-primary bg-primary/5"
      case "active":
        return "border-secondary bg-secondary/5"
      case "pending":
        return "border-muted bg-muted/5"
      default:
        return "border-muted bg-muted/5"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Approval Workflow</span>
          <Badge variant="outline">
            {completedSteps}/{totalSteps} Steps
          </Badge>
        </CardTitle>
        <CardDescription>Track the progress of this approval request</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Overall Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              <div className={`flex items-start gap-4 p-4 rounded-lg border-2 ${getStepColor(step.status)}`}>
                <div className="flex-shrink-0 mt-1">{getStepIcon(step.status)}</div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{step.title}</h4>
                    <Badge
                      variant={
                        step.status === "completed" ? "default" : step.status === "active" ? "secondary" : "outline"
                      }
                      className="capitalize"
                    >
                      {step.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground">{step.description}</p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Assignee: {step.assignee}</span>
                    {step.completedAt && <span>Completed: {new Date(step.completedAt).toLocaleString()}</span>}
                    {step.estimatedTime && step.status !== "completed" && <span>Est. Time: {step.estimatedTime}</span>}
                  </div>

                  {step.status === "active" && (
                    <div className="flex items-center gap-2 pt-2">
                      <Button size="sm" variant="outline">
                        Take Action
                      </Button>
                      <Button size="sm" variant="ghost">
                        Add Comment
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t">
          <div className="flex items-center justify-between text-sm">
            <span>Request ID: {requestId}</span>
            <span>Type: {requestType}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
