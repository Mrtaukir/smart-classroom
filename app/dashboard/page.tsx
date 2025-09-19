"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Building, Clock, CheckCircle, TrendingUp, FileText } from "lucide-react"
import { UtilizationChart } from "@/components/dashboard/utilization-chart"
import { ConflictAnalysis } from "@/components/dashboard/conflict-analysis"
import { FacultyWorkloadChart } from "@/components/dashboard/faculty-workload-chart"
import { DepartmentOverview } from "@/components/dashboard/department-overview"
import { ScheduleCalendar } from "@/components/dashboard/schedule-calendar"
import { RecentActivities } from "@/components/dashboard/recent-activities"

export default function DashboardPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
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

  if (!userRole) {
    return <div>Loading...</div>
  }

  const stats = [
    {
      title: "Total Classrooms",
      value: "24",
      description: "18 available, 6 occupied",
      icon: Building,
      color: "text-primary",
      trend: "+2 from last month",
      trendUp: true,
    },
    {
      title: "Active Faculty",
      value: "156",
      description: "12 on leave this week",
      icon: Users,
      color: "text-secondary",
      trend: "-3 from last week",
      trendUp: false,
    },
    {
      title: "Scheduled Classes",
      value: "342",
      description: "This week",
      icon: Calendar,
      color: "text-chart-1",
      trend: "+15% from last week",
      trendUp: true,
    },
    {
      title: "Pending Approvals",
      value: "8",
      description: "3 urgent requests",
      icon: Clock,
      color: "text-destructive",
      trend: "-2 from yesterday",
      trendUp: true,
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={userRole} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userEmail={userEmail} userRole={userRole} />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                    <div
                      className={`flex items-center gap-1 mt-1 text-xs ${stat.trendUp ? "text-secondary" : "text-destructive"}`}
                    >
                      <TrendingUp className={`h-3 w-3 ${stat.trendUp ? "" : "rotate-180"}`} />
                      {stat.trend}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Charts and Analytics */}
              <div className="lg:col-span-2 space-y-6">
                <UtilizationChart />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ConflictAnalysis />
                  <FacultyWorkloadChart />
                </div>
              </div>

              {/* Right Column - Quick Actions and Activities */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common tasks for your role</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {userRole === "admin" && (
                      <>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/timetables")}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          Generate New Timetable
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/classrooms")}
                        >
                          <Building className="mr-2 h-4 w-4" />
                          Manage Classrooms
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/faculty")}
                        >
                          <Users className="mr-2 h-4 w-4" />
                          Faculty Management
                        </Button>
                      </>
                    )}
                    {userRole === "faculty" && (
                      <>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/timetables")}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          View My Schedule
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/approvals")}
                        >
                          <Clock className="mr-2 h-4 w-4" />
                          Request Schedule Change
                        </Button>
                        <Button className="w-full justify-start bg-transparent" variant="outline">
                          <FileText className="mr-2 h-4 w-4" />
                          Submit Leave Request
                        </Button>
                      </>
                    )}
                    {(userRole === "hod" || userRole === "registrar") && (
                      <>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/approvals")}
                        >
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Review Approvals
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/reports")}
                        >
                          <TrendingUp className="mr-2 h-4 w-4" />
                          Department Analytics
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => router.push("/timetables")}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          Department Schedule
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>

                <RecentActivities />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DepartmentOverview userRole={userRole} />
              <ScheduleCalendar />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
