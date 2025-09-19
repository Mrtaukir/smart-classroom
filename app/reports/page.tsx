"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Download, TrendingUp, Users, Calendar, FileText } from "lucide-react"

export default function ReportsPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("this-month")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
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

  const utilizationTrend = [
    { month: "Aug", classrooms: 78, faculty: 82, overall: 80 },
    { month: "Sep", classrooms: 85, faculty: 88, overall: 87 },
    { month: "Oct", classrooms: 92, faculty: 85, overall: 89 },
    { month: "Nov", classrooms: 88, faculty: 90, overall: 89 },
    { month: "Dec", classrooms: 95, faculty: 92, overall: 94 },
  ]

  const departmentPerformance = [
    { name: "Computer Science", utilization: 92, satisfaction: 88, conflicts: 2 },
    { name: "Mathematics", utilization: 78, satisfaction: 85, conflicts: 1 },
    { name: "Physics", utilization: 85, satisfaction: 82, conflicts: 3 },
    { name: "Chemistry", utilization: 73, satisfaction: 79, conflicts: 4 },
  ]

  const conflictTypes = [
    { name: "Room Conflicts", value: 45, color: "hsl(var(--destructive))" },
    { name: "Faculty Conflicts", value: 30, color: "hsl(var(--secondary))" },
    { name: "Time Conflicts", value: 25, color: "hsl(var(--primary))" },
  ]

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
                <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
                <p className="text-muted-foreground">Comprehensive insights and performance metrics</p>
              </div>

              <div className="flex items-center gap-4">
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="this-month">This Month</SelectItem>
                    <SelectItem value="this-semester">This Semester</SelectItem>
                    <SelectItem value="this-year">This Year</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                  </SelectContent>
                </Select>

                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Utilization</CardTitle>
                  <TrendingUp className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">89%</div>
                  <p className="text-xs text-muted-foreground">+5% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
                  <Calendar className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Conflicts Resolved</CardTitle>
                  <FileText className="h-4 w-4 text-chart-1" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94%</div>
                  <p className="text-xs text-muted-foreground">Resolution rate</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Faculty Satisfaction</CardTitle>
                  <Users className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.4/10</div>
                  <p className="text-xs text-muted-foreground">Average rating</p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="utilization" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="utilization">Utilization Trends</TabsTrigger>
                <TabsTrigger value="departments">Department Analysis</TabsTrigger>
                <TabsTrigger value="conflicts">Conflict Analysis</TabsTrigger>
                <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
              </TabsList>

              <TabsContent value="utilization" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Resource Utilization Trends</CardTitle>
                    <CardDescription>Monthly utilization rates for classrooms and faculty</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <LineChart data={utilizationTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="classrooms"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          name="Classrooms"
                        />
                        <Line
                          type="monotone"
                          dataKey="faculty"
                          stroke="hsl(var(--secondary))"
                          strokeWidth={2}
                          name="Faculty"
                        />
                        <Line
                          type="monotone"
                          dataKey="overall"
                          stroke="hsl(var(--chart-1))"
                          strokeWidth={3}
                          name="Overall"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="departments" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Department Performance Comparison</CardTitle>
                    <CardDescription>Utilization, satisfaction, and conflict metrics by department</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={departmentPerformance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="utilization" fill="hsl(var(--primary))" name="Utilization %" />
                        <Bar dataKey="satisfaction" fill="hsl(var(--secondary))" name="Satisfaction %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="conflicts" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Conflict Distribution</CardTitle>
                      <CardDescription>Types of scheduling conflicts encountered</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={conflictTypes}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {conflictTypes.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Conflict Resolution</CardTitle>
                      <CardDescription>Monthly conflict resolution statistics</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Total Conflicts</span>
                          <Badge variant="outline">127</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Resolved</span>
                          <Badge variant="default">119</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Pending</span>
                          <Badge variant="secondary">8</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Resolution Rate</span>
                          <Badge variant="default">94%</Badge>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <h4 className="text-sm font-medium mb-2">Average Resolution Time</h4>
                        <div className="text-2xl font-bold">2.3 hours</div>
                        <p className="text-xs text-muted-foreground">15% faster than last month</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>System Performance</CardTitle>
                      <CardDescription>Key performance indicators</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Timetable Generation Speed</span>
                          <Badge variant="default">2.3s avg</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Optimization Success Rate</span>
                          <Badge variant="default">96%</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">User Satisfaction</span>
                          <Badge variant="default">8.4/10</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">System Uptime</span>
                          <Badge variant="default">99.8%</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Usage Statistics</CardTitle>
                      <CardDescription>Platform usage metrics</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Active Users</span>
                          <Badge variant="outline">156</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Timetables Generated</span>
                          <Badge variant="outline">47</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Approvals Processed</span>
                          <Badge variant="outline">234</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Reports Downloaded</span>
                          <Badge variant="outline">89</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
