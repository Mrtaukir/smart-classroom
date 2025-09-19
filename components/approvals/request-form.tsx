"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Send, Plus } from "lucide-react"
import { format } from "date-fns"

interface RequestFormProps {
  userRole: string
  userEmail: string
  onSubmit: (request: any) => void
}

export function RequestForm({ userRole, userEmail, onSubmit }: RequestFormProps) {
  const [requestType, setRequestType] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    department: "",
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    details: {} as any,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newRequest = {
      id: Date.now().toString(),
      type: requestType,
      title: formData.title,
      description: formData.description,
      requestedBy: userEmail,
      requestedByRole: userRole,
      department: formData.department,
      priority: formData.priority,
      status: "pending",
      submittedAt: new Date().toISOString(),
      details: formData.details,
    }

    onSubmit(newRequest)

    // Reset form
    setRequestType("")
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      department: "",
      startDate: undefined,
      endDate: undefined,
      details: {},
    })
  }

  const renderTypeSpecificFields = () => {
    switch (requestType) {
      case "schedule_change":
        return (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentTime">Current Time</Label>
              <Input
                id="currentTime"
                placeholder="e.g., 9:00-10:00"
                value={formData.details.currentTime || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, currentTime: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requestedTime">Requested Time</Label>
              <Input
                id="requestedTime"
                placeholder="e.g., 11:00-12:00"
                value={formData.details.requestedTime || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, requestedTime: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="Subject name"
                value={formData.details.subject || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, subject: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="batch">Batch</Label>
              <Input
                id="batch"
                placeholder="e.g., CS-3A"
                value={formData.details.batch || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, batch: e.target.value },
                  }))
                }
              />
            </div>
          </div>
        )

      case "room_change":
        return (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentRoom">Current Room</Label>
              <Input
                id="currentRoom"
                placeholder="e.g., A-101"
                value={formData.details.currentRoom || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, currentRoom: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requestedRoom">Requested Room</Label>
              <Input
                id="requestedRoom"
                placeholder="e.g., A-105"
                value={formData.details.requestedRoom || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, requestedRoom: e.target.value },
                  }))
                }
              />
            </div>
          </div>
        )

      case "faculty_leave":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.startDate ? format(formData.startDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.startDate}
                      onSelect={(date) => setFormData((prev) => ({ ...prev, startDate: date }))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.endDate ? format(formData.endDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.endDate}
                      onSelect={(date) => setFormData((prev) => ({ ...prev, endDate: date }))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="substituteFaculty">Substitute Faculty (if arranged)</Label>
              <Input
                id="substituteFaculty"
                placeholder="Faculty name"
                value={formData.details.substituteFaculty || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, substituteFaculty: e.target.value },
                  }))
                }
              />
            </div>
          </div>
        )

      case "resource_request":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="resource">Resource Type</Label>
                <Select
                  value={formData.details.resource || ""}
                  onValueChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      details: { ...prev.details, resource: value },
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select resource" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Projector">Projector</SelectItem>
                    <SelectItem value="Whiteboard">Whiteboard</SelectItem>
                    <SelectItem value="Computer">Computer</SelectItem>
                    <SelectItem value="Audio System">Audio System</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="room">Room</Label>
                <Input
                  id="room"
                  placeholder="e.g., A-101"
                  value={formData.details.room || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      details: { ...prev.details, room: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="justification">Justification</Label>
              <Textarea
                id="justification"
                placeholder="Explain why this resource is needed"
                value={formData.details.justification || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    details: { ...prev.details, justification: e.target.value },
                  }))
                }
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Submit New Request
        </CardTitle>
        <CardDescription>Create a new approval request for review</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="requestType">Request Type</Label>
            <Select value={requestType} onValueChange={setRequestType}>
              <SelectTrigger>
                <SelectValue placeholder="Select request type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="schedule_change">Schedule Change</SelectItem>
                <SelectItem value="room_change">Room Change</SelectItem>
                <SelectItem value="faculty_leave">Faculty Leave</SelectItem>
                <SelectItem value="resource_request">Resource Request</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {requestType && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Request Title</Label>
                  <Input
                    id="title"
                    placeholder="Brief title for your request"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select
                    value={formData.department}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, department: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Detailed description of your request"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {renderTypeSpecificFields()}

              <Button type="submit" className="w-full">
                <Send className="mr-2 h-4 w-4" />
                Submit Request
              </Button>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
