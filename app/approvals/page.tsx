"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  User,
  Calendar,
  Building,
  MessageSquare,
  Filter,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface ApprovalRequest {
  id: string
  type: "schedule_change" | "room_change" | "faculty_leave" | "timetable_approval" | "resource_request"
  title: string
  description: string
  requestedBy: string
  requestedByRole: string
  department: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "pending" | "approved" | "rejected" | "under_review"
  submittedAt: string
  reviewedBy?: string
  reviewedAt?: string
  comments?: string
  details: any
}

export default function ApprovalsPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [selectedTab, setSelectedTab] = useState("pending")
  const [selectedPriority, setSelectedPriority] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [reviewDialog, setReviewDialog] = useState<{ open: boolean; request: ApprovalRequest | null }>({
    open: false,
    request: null,
  })
  const [reviewComments, setReviewComments] = useState("")
  const [approvals, setApprovals] = useState<ApprovalRequest[]>([
    {
      id: "1",
      type: "schedule_change",
      title: "Change CS-301 class timing",
      description: "Request to move Data Structures class from 9:00 AM to 11:00 AM due to faculty availability",
      requestedBy: "Dr. Rajesh Kumar",
      requestedByRole: "faculty",
      department: "Computer Science",
      priority: "medium",
      status: "pending",
      submittedAt: "2024-01-15T10:30:00Z",
      details: {
        currentTime: "9:00-10:00",
        requestedTime: "11:00-12:00",
        subject: "Data Structures",
        batch: "CS-3A",
        reason: "Faculty has a conflicting meeting",
      },
    },
    {
      id: "2",
      type: "room_change",
      title: "Room change for Physics Lab",
      description: "Request to change lab venue from D-102 to D-105 due to equipment maintenance",
      requestedBy: "Prof. Sarah Wilson",
      requestedByRole: "faculty",
      department: "Physics",
      priority: "high",
      status: "pending",
      submittedAt: "2024-01-15T14:20:00Z",
      details: {
        currentRoom: "D-102",
        requestedRoom: "D-105",
        subject: "Physics Lab",
        batch: "PHY-2B",
        reason: "Equipment maintenance in current lab",
      },
    },
    {
      id: "3",
      type: "faculty_leave",
      title: "Medical leave request",
      description: "Request for 3-day medical leave with substitute arrangement",
      requestedBy: "Dr. Amit Singh",
      requestedByRole: "faculty",
      department: "Mathematics",
      priority: "urgent",
      status: "under_review",
      submittedAt: "2024-01-14T09:15:00Z",
      details: {
        startDate: "2024-01-18",
        endDate: "2024-01-20",
        reason: "Medical treatment",
        substituteArranged: true,
        substituteFaculty: "Prof. Priya Sharma",
      },
    },
    {
      id: "4",
      type: "timetable_approval",
      title: "New semester timetable approval",
      description: "Generated timetable for Computer Science Department - Semester 5",
      requestedBy: "System",
      requestedByRole: "system",
      department: "Computer Science",
      priority: "high",
      status: "approved",
      submittedAt: "2024-01-13T16:45:00Z",
      reviewedBy: "Dr. Department Head",
      reviewedAt: "2024-01-14T10:30:00Z",
      comments: "Approved with minor adjustments to lab timings",
      details: {
        semester: 5,
        totalClasses: 42,
        conflicts: 0,
        utilization: 89,
      },
    },
    {
      id: "5",
      type: "resource_request",
      title: "Additional projector request",
      description: "Request for additional projector in Room C-301 for presentations",
      requestedBy: "Prof. John Doe",
      requestedByRole: "faculty",
      department: "Chemistry",
      priority: "low",
      status: "rejected",
      submittedAt: "2024-01-12T11:20:00Z",
      reviewedBy: "Admin",
      reviewedAt: "2024-01-13T09:15:00Z",
      comments: "Budget constraints - request deferred to next quarter",
      details: {
        resource: "Projector",
        room: "C-301",
        justification: "Enhanced presentation capabilities for organic chemistry lectures",
      },
    },
  ])
  const router = useRouter()

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const email = localStorage.getItem("userEmail")

    if (!role || !email) {
      router.push("/")
      return
    }

    setUserRole(role)
    setUserEmail(email)
  }, [router])

  const handleApprove = (id: string) => {
    setApprovals((prev) =>
      prev.map((approval) =>
        approval.id === id
          ? {
              ...approval,
              status: "approved" as const,
              reviewedBy: userEmail,
              reviewedAt: new Date().toISOString(),
              comments: reviewComments || "Approved",
            }
          : approval,
      ),
    )
    setReviewDialog({ open: false, request: null })
    setReviewComments("")
  }

  const handleReject = (id: string) => {
    setApprovals((prev) =>
      prev.map((approval) =>
        approval.id === id
          ? {
              ...approval,
              status: "rejected" as const,
              reviewedBy: userEmail,
              reviewedAt: new Date().toISOString(),
              comments: reviewComments || "Rejected",
            }
          : approval,
      ),
    )
    setReviewDialog({ open: false, request: null })
    setReviewComments("")
  }

  const handleReview = (request: ApprovalRequest) => {
    setReviewDialog({ open: true, request })
    setReviewComments("")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "destructive"
      case "high":
        return "secondary"
      case "medium":
        return "default"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "default"
      case "rejected":
        return "destructive"
      case "under_review":
        return "secondary"
      case "pending":
        return "outline"
      default:
        return "outline"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "schedule_change":
        return Clock
      case "room_change":
        return Building
      case "faculty_leave":
        return User
      case "timetable_approval":
        return Calendar
      case "resource_request":
        return AlertTriangle
      default:
        return MessageSquare
    }
  }

  const filteredApprovals = approvals.filter((approval) => {
    if (selectedTab !== "all" && approval.status !== selectedTab) return false
    if (selectedPriority !== "all" && approval.priority !== selectedPriority) return false
    if (selectedType !== "all" && approval.type !== selectedType) return false
    return true
  })

  const stats = {
    pending: approvals.filter((a) => a.status === "pending").length,
    underReview: approvals.filter((a) => a.status === "under_review").length,
    approved: approvals.filter((a) => a.status === "approved").length,
    rejected: approvals.filter((a) => a.status === "rejected").length,
  }

  if (!userRole) {
    return <div>Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={userRole} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userEmail={userEmail} userRole={userRole} />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Review & Approvals</h1>
                <p className="text-muted-foreground">Manage approval requests and workflow processes</p>
              </div>

              <div className="flex items-center gap-4">
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Request Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="schedule_change">Schedule Change</SelectItem>
                    <SelectItem value="room_change">Room Change</SelectItem>
                    <SelectItem value="faculty_leave">Faculty Leave</SelectItem>
                    <SelectItem value="timetable_approval">Timetable Approval</SelectItem>
                    <SelectItem value="resource_request">Resource Request</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.pending}</div>
                  <p className="text-xs text-muted-foreground">Awaiting review</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Under Review</CardTitle>
                  <MessageSquare className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.underReview}</div>
                  <p className="text-xs text-muted-foreground">Being processed</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Approved</CardTitle>
                  <CheckCircle className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.approved}</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rejected</CardTitle>
                  <XCircle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.rejected}</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
            </div>

            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
                <TabsTrigger value="under_review">Under Review ({stats.underReview})</TabsTrigger>
                <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
                <TabsTrigger value="rejected">Rejected ({stats.rejected})</TabsTrigger>
                <TabsTrigger value="all">All Requests</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedTab} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5" />
                      Approval Requests
                    </CardTitle>
                    <CardDescription>
                      {selectedTab === "all"
                        ? "All approval requests"
                        : `Requests with status: ${selectedTab.replace("_", " ")}`}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Request</TableHead>
                          <TableHead>Requested By</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Submitted</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredApprovals.map((request) => {
                          const TypeIcon = getTypeIcon(request.type)
                          return (
                            <TableRow key={request.id}>
                              <TableCell>
                                <div className="flex items-start gap-3">
                                  <TypeIcon className="h-4 w-4 mt-1 text-muted-foreground" />
                                  <div>
                                    <div className="font-medium">{request.title}</div>
                                    <div className="text-sm text-muted-foreground line-clamp-2">
                                      {request.description}
                                    </div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div>
                                  <div className="font-medium">{request.requestedBy}</div>
                                  <div className="text-sm text-muted-foreground capitalize">
                                    {request.requestedByRole}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>{request.department}</TableCell>
                              <TableCell>
                                <Badge variant={getPriorityColor(request.priority)} className="capitalize">
                                  {request.priority}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={getStatusColor(request.status)} className="capitalize">
                                  {request.status.replace("_", " ")}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="text-sm">{new Date(request.submittedAt).toLocaleDateString()}</div>
                                <div className="text-xs text-muted-foreground">
                                  {new Date(request.submittedAt).toLocaleTimeString()}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  {request.status === "pending" && (userRole === "admin" || userRole === "hod") && (
                                    <Button variant="outline" size="sm" onClick={() => handleReview(request)}>
                                      Review
                                    </Button>
                                  )}
                                  {request.status !== "pending" && (
                                    <Button variant="ghost" size="sm">
                                      View Details
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>

                    {filteredApprovals.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        No approval requests found for the selected criteria.
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      {/* Review Dialog */}
      <Dialog open={reviewDialog.open} onOpenChange={(open) => setReviewDialog({ open, request: null })}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Request</DialogTitle>
            <DialogDescription>Review and approve or reject this request</DialogDescription>
          </DialogHeader>

          {reviewDialog.request && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium">{reviewDialog.request.title}</h4>
                  <p className="text-sm text-muted-foreground">{reviewDialog.request.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Requested by:</span>
                    <div>{reviewDialog.request.requestedBy}</div>
                  </div>
                  <div>
                    <span className="font-medium">Department:</span>
                    <div>{reviewDialog.request.department}</div>
                  </div>
                  <div>
                    <span className="font-medium">Priority:</span>
                    <Badge variant={getPriorityColor(reviewDialog.request.priority)} className="capitalize">
                      {reviewDialog.request.priority}
                    </Badge>
                  </div>
                  <div>
                    <span className="font-medium">Submitted:</span>
                    <div>{new Date(reviewDialog.request.submittedAt).toLocaleString()}</div>
                  </div>
                </div>

                {/* Request Details */}
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h5 className="font-medium mb-2">Request Details</h5>
                  <div className="space-y-2 text-sm">
                    {Object.entries(reviewDialog.request.details).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="capitalize font-medium">{key.replace(/([A-Z])/g, " $1")}:</span>
                        <span>{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Review Comments</Label>
                <Textarea
                  id="comments"
                  placeholder="Add your review comments here..."
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex items-center gap-4 pt-4">
                <Button onClick={() => handleApprove(reviewDialog.request!.id)} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Approve
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleReject(reviewDialog.request!.id)}
                  className="flex items-center gap-2"
                >
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
                <Button variant="outline" onClick={() => setReviewDialog({ open: false, request: null })}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
