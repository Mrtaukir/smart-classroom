"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Download, RefreshCw, Settings, Eye, CheckCircle, AlertTriangle } from "lucide-react"
import { TimetableGenerator } from "@/components/timetable/timetable-generator"
import { TimetableViewer } from "@/components/timetable/timetable-viewer"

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

interface GeneratedTimetable {
  id: string
  name: string
  department: string
  semester: number
  batch: string
  entries: TimetableEntry[]
  conflicts: string[]
  utilization: number
  status: "draft" | "approved" | "active"
  createdAt: string
}

export default function TimetablesPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [selectedSemester, setSelectedSemester] = useState("all")
  const [activeTab, setActiveTab] = useState("view")
  const [timetables, setTimetables] = useState<GeneratedTimetable[]>([
    {
      id: "1",
      name: "CS Semester 3 - Batch A",
      department: "Computer Science",
      semester: 3,
      batch: "CS-3A",
      entries: [
        {
          id: "1",
          day: "Monday",
          timeSlot: "9:00-10:00",
          subject: "Data Structures",
          faculty: "Dr. Rajesh Kumar",
          room: "A-101",
          batch: "CS-3A",
          type: "theory",
        },
        {
          id: "2",
          day: "Monday",
          timeSlot: "10:00-11:00",
          subject: "Database Lab",
          faculty: "Prof. Priya Sharma",
          room: "B-205",
          batch: "CS-3A",
          type: "practical",
        },
        // Add more entries for a complete timetable
      ],
      conflicts: [],
      utilization: 85,
      status: "active",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      name: "Math Semester 1 - All Batches",
      department: "Mathematics",
      semester: 1,
      batch: "MATH-1A",
      entries: [],
      conflicts: ["Room A-101 double booked at 10:00-11:00"],
      utilization: 72,
      status: "draft",
      createdAt: "2024-01-16",
    },
  ])
  const [isGenerating, setIsGenerating] = useState(false)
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

  const handleGenerateTimetable = async () => {
    setIsGenerating(true)
    // Simulate timetable generation
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const newTimetable: GeneratedTimetable = {
      id: Date.now().toString(),
      name: `Generated Timetable - ${new Date().toLocaleDateString()}`,
      department: selectedDepartment === "all" ? "All Departments" : selectedDepartment,
      semester: selectedSemester === "all" ? 0 : Number.parseInt(selectedSemester),
      batch: "Auto-Generated",
      entries: [
        {
          id: Date.now().toString(),
          day: "Monday",
          timeSlot: "9:00-10:00",
          subject: "Generated Subject",
          faculty: "Auto-Assigned Faculty",
          room: "Auto-Assigned Room",
          batch: "Generated Batch",
          type: "theory",
        },
      ],
      conflicts: [],
      utilization: Math.floor(Math.random() * 30) + 70,
      status: "draft",
      createdAt: new Date().toISOString().split("T")[0],
    }

    setTimetables((prev) => [newTimetable, ...prev])
    setIsGenerating(false)
  }

  const handleApproveTimetable = (id: string) => {
    setTimetables((prev) => prev.map((tt) => (tt.id === id ? { ...tt, status: "approved" as const } : tt)))
  }

  const handleActivateTimetable = (id: string) => {
    setTimetables((prev) =>
      prev.map((tt) => ({
        ...tt,
        status: tt.id === id ? ("active" as const) : tt.status === "active" ? ("approved" as const) : tt.status,
      })),
    )
  }

  const filteredTimetables = timetables.filter((tt) => {
    if (selectedDepartment !== "all" && tt.department !== selectedDepartment) return false
    if (selectedSemester !== "all" && tt.semester !== Number.parseInt(selectedSemester)) return false
    return true
  })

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
                <h1 className="text-3xl font-bold text-foreground">Timetable Management</h1>
                <p className="text-muted-foreground">Generate, view, and manage optimized timetables</p>
              </div>

              <div className="flex items-center gap-4">
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="1">Sem 1</SelectItem>
                    <SelectItem value="2">Sem 2</SelectItem>
                    <SelectItem value="3">Sem 3</SelectItem>
                    <SelectItem value="4">Sem 4</SelectItem>
                    <SelectItem value="5">Sem 5</SelectItem>
                    <SelectItem value="6">Sem 6</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Timetables</CardTitle>
                  <Calendar className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{timetables.length}</div>
                  <p className="text-xs text-muted-foreground">Across all departments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active</CardTitle>
                  <CheckCircle className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{timetables.filter((tt) => tt.status === "active").length}</div>
                  <p className="text-xs text-muted-foreground">Currently in use</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{timetables.filter((tt) => tt.status === "draft").length}</div>
                  <p className="text-xs text-muted-foreground">Awaiting review</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Utilization</CardTitle>
                  <Settings className="h-4 w-4 text-chart-1" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.round(timetables.reduce((sum, tt) => sum + tt.utilization, 0) / timetables.length)}%
                  </div>
                  <p className="text-xs text-muted-foreground">Resource efficiency</p>
                </CardContent>
              </Card>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="view">View Timetables</TabsTrigger>
                <TabsTrigger value="generate">Generate New</TabsTrigger>
                <TabsTrigger value="optimize">Optimize Existing</TabsTrigger>
              </TabsList>

              <TabsContent value="view" className="space-y-6">
                <div className="grid gap-6">
                  {filteredTimetables.map((timetable) => (
                    <Card key={timetable.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {timetable.name}
                              <Badge
                                variant={
                                  timetable.status === "active"
                                    ? "default"
                                    : timetable.status === "approved"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {timetable.status}
                              </Badge>
                            </CardTitle>
                            <CardDescription>
                              {timetable.department} • Semester {timetable.semester} • Created: {timetable.createdAt}
                            </CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="mr-2 h-4 w-4" />
                              Export
                            </Button>
                            {timetable.status === "draft" && userRole === "admin" && (
                              <Button size="sm" onClick={() => handleApproveTimetable(timetable.id)}>
                                Approve
                              </Button>
                            )}
                            {timetable.status === "approved" && userRole === "admin" && (
                              <Button size="sm" onClick={() => handleActivateTimetable(timetable.id)}>
                                Activate
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Utilization:</span>
                            <Badge variant="outline">{timetable.utilization}%</Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Classes:</span>
                            <Badge variant="outline">{timetable.entries.length}</Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Conflicts:</span>
                            <Badge variant={timetable.conflicts.length > 0 ? "destructive" : "default"}>
                              {timetable.conflicts.length}
                            </Badge>
                          </div>
                        </div>

                        {timetable.conflicts.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium text-destructive">Conflicts:</h4>
                            {timetable.conflicts.map((conflict, index) => (
                              <div key={index} className="text-sm text-destructive bg-destructive/10 p-2 rounded">
                                {conflict}
                              </div>
                            ))}
                          </div>
                        )}

                        {timetable.entries.length > 0 && <TimetableViewer entries={timetable.entries} />}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="generate" className="space-y-6">
                <TimetableGenerator
                  onGenerate={handleGenerateTimetable}
                  isGenerating={isGenerating}
                  selectedDepartment={selectedDepartment}
                  selectedSemester={selectedSemester}
                />
              </TabsContent>

              <TabsContent value="optimize" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Optimize Existing Timetables</CardTitle>
                    <CardDescription>
                      Improve existing timetables by resolving conflicts and optimizing resource utilization
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid gap-4">
                        {timetables
                          .filter((tt) => tt.conflicts.length > 0 || tt.utilization < 80)
                          .map((timetable) => (
                            <div key={timetable.id} className="flex items-center justify-between p-4 border rounded-lg">
                              <div>
                                <div className="font-medium">{timetable.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {timetable.conflicts.length} conflicts • {timetable.utilization}% utilization
                                </div>
                              </div>
                              <Button variant="outline">
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Optimize
                              </Button>
                            </div>
                          ))}
                      </div>
                      {timetables.filter((tt) => tt.conflicts.length > 0 || tt.utilization < 80).length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          All timetables are optimally configured with no conflicts.
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
