"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Users, BookOpen, Calendar } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Faculty {
  id: string
  name: string
  email: string
  department: string
  designation: string
  subjects: string[]
  maxHoursPerDay: number
  maxHoursPerWeek: number
  avgLeavesPerMonth: number
  status: "active" | "on-leave" | "inactive"
}

export default function FacultyPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [faculty, setFaculty] = useState<Faculty[]>([
    {
      id: "1",
      name: "Dr. Rajesh Kumar",
      email: "rajesh.kumar@college.edu",
      department: "Computer Science",
      designation: "Professor",
      subjects: ["Data Structures", "Algorithms", "Database Systems"],
      maxHoursPerDay: 6,
      maxHoursPerWeek: 30,
      avgLeavesPerMonth: 2,
      status: "active",
    },
    {
      id: "2",
      name: "Prof. Priya Sharma",
      email: "priya.sharma@college.edu",
      department: "Mathematics",
      designation: "Associate Professor",
      subjects: ["Calculus", "Linear Algebra", "Statistics"],
      maxHoursPerDay: 5,
      maxHoursPerWeek: 25,
      avgLeavesPerMonth: 1,
      status: "active",
    },
    {
      id: "3",
      name: "Dr. Amit Singh",
      email: "amit.singh@college.edu",
      department: "Physics",
      designation: "Assistant Professor",
      subjects: ["Quantum Physics", "Thermodynamics"],
      maxHoursPerDay: 4,
      maxHoursPerWeek: 20,
      avgLeavesPerMonth: 3,
      status: "on-leave",
    },
  ])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    subjects: "",
    maxHoursPerDay: "",
    maxHoursPerWeek: "",
    avgLeavesPerMonth: "",
    status: "active" as const,
  })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newFaculty: Faculty = {
      id: editingFaculty?.id || Date.now().toString(),
      name: formData.name,
      email: formData.email,
      department: formData.department,
      designation: formData.designation,
      subjects: formData.subjects.split(",").map((item) => item.trim()),
      maxHoursPerDay: Number.parseInt(formData.maxHoursPerDay),
      maxHoursPerWeek: Number.parseInt(formData.maxHoursPerWeek),
      avgLeavesPerMonth: Number.parseInt(formData.avgLeavesPerMonth),
      status: formData.status,
    }

    if (editingFaculty) {
      setFaculty((prev) => prev.map((f) => (f.id === editingFaculty.id ? newFaculty : f)))
    } else {
      setFaculty((prev) => [...prev, newFaculty])
    }

    setIsDialogOpen(false)
    setEditingFaculty(null)
    setFormData({
      name: "",
      email: "",
      department: "",
      designation: "",
      subjects: "",
      maxHoursPerDay: "",
      maxHoursPerWeek: "",
      avgLeavesPerMonth: "",
      status: "active",
    })
  }

  const handleEdit = (facultyMember: Faculty) => {
    setEditingFaculty(facultyMember)
    setFormData({
      name: facultyMember.name,
      email: facultyMember.email,
      department: facultyMember.department,
      designation: facultyMember.designation,
      subjects: facultyMember.subjects.join(", "),
      maxHoursPerDay: facultyMember.maxHoursPerDay.toString(),
      maxHoursPerWeek: facultyMember.maxHoursPerWeek.toString(),
      avgLeavesPerMonth: facultyMember.avgLeavesPerMonth.toString(),
      status: facultyMember.status,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setFaculty((prev) => prev.filter((f) => f.id !== id))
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
                <h1 className="text-3xl font-bold text-foreground">Faculty Management</h1>
                <p className="text-muted-foreground">Manage faculty members and their teaching parameters</p>
              </div>

              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Faculty
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingFaculty ? "Edit Faculty" : "Add New Faculty"}</DialogTitle>
                    <DialogDescription>
                      {editingFaculty ? "Update faculty member details" : "Enter faculty member information"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Dr. John Doe"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="john.doe@college.edu"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Economics">Economics</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="designation">Designation</Label>
                        <Select
                          value={formData.designation}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, designation: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select designation" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Professor">Professor</SelectItem>
                            <SelectItem value="Associate Professor">Associate Professor</SelectItem>
                            <SelectItem value="Assistant Professor">Assistant Professor</SelectItem>
                            <SelectItem value="Lecturer">Lecturer</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subjects">Subjects (comma-separated)</Label>
                      <Input
                        id="subjects"
                        value={formData.subjects}
                        onChange={(e) => setFormData((prev) => ({ ...prev, subjects: e.target.value }))}
                        placeholder="Data Structures, Algorithms, Database Systems"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="maxHoursPerDay">Max Hours/Day</Label>
                        <Input
                          id="maxHoursPerDay"
                          type="number"
                          value={formData.maxHoursPerDay}
                          onChange={(e) => setFormData((prev) => ({ ...prev, maxHoursPerDay: e.target.value }))}
                          placeholder="6"
                          min="1"
                          max="8"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="maxHoursPerWeek">Max Hours/Week</Label>
                        <Input
                          id="maxHoursPerWeek"
                          type="number"
                          value={formData.maxHoursPerWeek}
                          onChange={(e) => setFormData((prev) => ({ ...prev, maxHoursPerWeek: e.target.value }))}
                          placeholder="30"
                          min="1"
                          max="40"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="avgLeavesPerMonth">Avg Leaves/Month</Label>
                        <Input
                          id="avgLeavesPerMonth"
                          type="number"
                          value={formData.avgLeavesPerMonth}
                          onChange={(e) => setFormData((prev) => ({ ...prev, avgLeavesPerMonth: e.target.value }))}
                          placeholder="2"
                          min="0"
                          max="10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select
                        value={formData.status}
                        onValueChange={(value: any) => setFormData((prev) => ({ ...prev, status: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="on-leave">On Leave</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" className="w-full">
                      {editingFaculty ? "Update Faculty" : "Add Faculty"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Faculty</CardTitle>
                  <Users className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{faculty.length}</div>
                  <p className="text-xs text-muted-foreground">Across all departments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Faculty</CardTitle>
                  <BookOpen className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{faculty.filter((f) => f.status === "active").length}</div>
                  <p className="text-xs text-muted-foreground">Available for scheduling</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">On Leave</CardTitle>
                  <Calendar className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{faculty.filter((f) => f.status === "on-leave").length}</div>
                  <p className="text-xs text-muted-foreground">Currently unavailable</p>
                </CardContent>
              </Card>
            </div>

            {/* Faculty Table */}
            <Card>
              <CardHeader>
                <CardTitle>Faculty Details</CardTitle>
                <CardDescription>Complete list of all faculty members and their teaching parameters</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Designation</TableHead>
                      <TableHead>Subjects</TableHead>
                      <TableHead>Max Hours</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {faculty.map((facultyMember) => (
                      <TableRow key={facultyMember.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{facultyMember.name}</div>
                            <div className="text-sm text-muted-foreground">{facultyMember.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>{facultyMember.department}</TableCell>
                        <TableCell>{facultyMember.designation}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {facultyMember.subjects.slice(0, 2).map((subject, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {subject}
                              </Badge>
                            ))}
                            {facultyMember.subjects.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{facultyMember.subjects.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{facultyMember.maxHoursPerDay}h/day</div>
                            <div className="text-muted-foreground">{facultyMember.maxHoursPerWeek}h/week</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              facultyMember.status === "active"
                                ? "default"
                                : facultyMember.status === "on-leave"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {facultyMember.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleEdit(facultyMember)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(facultyMember.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
