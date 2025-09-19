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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Settings, Clock, Users, BookOpen, Save } from "lucide-react"

interface SchedulingParameters {
  maxClassesPerDay: number
  classesPerWeek: { [subject: string]: number }
  timeSlots: string[]
  breakDuration: number
  lunchBreakStart: string
  lunchBreakEnd: string
  specialSlots: { subject: string; day: string; time: string }[]
}

interface Subject {
  id: string
  name: string
  department: string
  semester: number
  credits: number
  type: "theory" | "practical" | "tutorial"
  classesPerWeek: number
}

interface Batch {
  id: string
  name: string
  department: string
  semester: number
  strength: number
  subjects: string[]
}

export default function SchedulingPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [parameters, setParameters] = useState<SchedulingParameters>({
    maxClassesPerDay: 6,
    classesPerWeek: {},
    timeSlots: ["9:00-10:00", "10:00-11:00", "11:15-12:15", "12:15-1:15", "2:15-3:15", "3:15-4:15"],
    breakDuration: 15,
    lunchBreakStart: "1:15",
    lunchBreakEnd: "2:15",
    specialSlots: [],
  })
  const [subjects, setSubjects] = useState<Subject[]>([
    {
      id: "1",
      name: "Data Structures",
      department: "Computer Science",
      semester: 3,
      credits: 4,
      type: "theory",
      classesPerWeek: 4,
    },
    {
      id: "2",
      name: "Database Lab",
      department: "Computer Science",
      semester: 3,
      credits: 2,
      type: "practical",
      classesPerWeek: 2,
    },
    {
      id: "3",
      name: "Calculus",
      department: "Mathematics",
      semester: 1,
      credits: 3,
      type: "theory",
      classesPerWeek: 3,
    },
  ])
  const [batches, setBatches] = useState<Batch[]>([
    {
      id: "1",
      name: "CS-3A",
      department: "Computer Science",
      semester: 3,
      strength: 60,
      subjects: ["Data Structures", "Database Lab"],
    },
    {
      id: "2",
      name: "CS-3B",
      department: "Computer Science",
      semester: 3,
      strength: 55,
      subjects: ["Data Structures", "Database Lab"],
    },
  ])
  const [newSubject, setNewSubject] = useState({
    name: "",
    department: "",
    semester: "",
    credits: "",
    type: "theory" as const,
    classesPerWeek: "",
  })
  const [newBatch, setNewBatch] = useState({
    name: "",
    department: "",
    semester: "",
    strength: "",
    subjects: "",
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

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault()
    const subject: Subject = {
      id: Date.now().toString(),
      name: newSubject.name,
      department: newSubject.department,
      semester: Number.parseInt(newSubject.semester),
      credits: Number.parseInt(newSubject.credits),
      type: newSubject.type,
      classesPerWeek: Number.parseInt(newSubject.classesPerWeek),
    }
    setSubjects((prev) => [...prev, subject])
    setNewSubject({
      name: "",
      department: "",
      semester: "",
      credits: "",
      type: "theory",
      classesPerWeek: "",
    })
  }

  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault()
    const batch: Batch = {
      id: Date.now().toString(),
      name: newBatch.name,
      department: newBatch.department,
      semester: Number.parseInt(newBatch.semester),
      strength: Number.parseInt(newBatch.strength),
      subjects: newBatch.subjects.split(",").map((s) => s.trim()),
    }
    setBatches((prev) => [...prev, batch])
    setNewBatch({
      name: "",
      department: "",
      semester: "",
      strength: "",
      subjects: "",
    })
  }

  const handleSaveParameters = () => {
    // Save parameters logic here
    alert("Scheduling parameters saved successfully!")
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
                <h1 className="text-3xl font-bold text-foreground">Scheduling Parameters</h1>
                <p className="text-muted-foreground">Configure scheduling constraints and academic parameters</p>
              </div>
              <Button onClick={handleSaveParameters}>
                <Save className="mr-2 h-4 w-4" />
                Save Parameters
              </Button>
            </div>

            <Tabs defaultValue="general" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="general">General Settings</TabsTrigger>
                <TabsTrigger value="subjects">Subjects</TabsTrigger>
                <TabsTrigger value="batches">Batches</TabsTrigger>
                <TabsTrigger value="constraints">Constraints</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Settings className="h-5 w-5" />
                        Basic Parameters
                      </CardTitle>
                      <CardDescription>Configure basic scheduling parameters</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="maxClasses">Maximum Classes Per Day</Label>
                        <Input
                          id="maxClasses"
                          type="number"
                          value={parameters.maxClassesPerDay}
                          onChange={(e) =>
                            setParameters((prev) => ({ ...prev, maxClassesPerDay: Number.parseInt(e.target.value) }))
                          }
                          min="1"
                          max="10"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="breakDuration">Break Duration (minutes)</Label>
                        <Input
                          id="breakDuration"
                          type="number"
                          value={parameters.breakDuration}
                          onChange={(e) =>
                            setParameters((prev) => ({ ...prev, breakDuration: Number.parseInt(e.target.value) }))
                          }
                          min="5"
                          max="30"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="lunchStart">Lunch Break Start</Label>
                          <Input
                            id="lunchStart"
                            type="time"
                            value={parameters.lunchBreakStart}
                            onChange={(e) => setParameters((prev) => ({ ...prev, lunchBreakStart: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lunchEnd">Lunch Break End</Label>
                          <Input
                            id="lunchEnd"
                            type="time"
                            value={parameters.lunchBreakEnd}
                            onChange={(e) => setParameters((prev) => ({ ...prev, lunchBreakEnd: e.target.value }))}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Time Slots
                      </CardTitle>
                      <CardDescription>Configure daily time slots</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {parameters.timeSlots.map((slot, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Badge variant="outline" className="min-w-0 flex-1">
                              {slot}
                            </Badge>
                            <Button variant="ghost" size="sm" className="text-destructive">
                              Remove
                            </Button>
                          </div>
                        ))}
                        <Button variant="outline" className="w-full bg-transparent">
                          Add Time Slot
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="subjects" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        Add New Subject
                      </CardTitle>
                      <CardDescription>Add subjects to the scheduling system</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleAddSubject} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="subjectName">Subject Name</Label>
                          <Input
                            id="subjectName"
                            value={newSubject.name}
                            onChange={(e) => setNewSubject((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder="Data Structures"
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="subjectDept">Department</Label>
                            <Select
                              value={newSubject.department}
                              onValueChange={(value) => setNewSubject((prev) => ({ ...prev, department: value }))}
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
                          <div className="space-y-2">
                            <Label htmlFor="semester">Semester</Label>
                            <Input
                              id="semester"
                              type="number"
                              value={newSubject.semester}
                              onChange={(e) => setNewSubject((prev) => ({ ...prev, semester: e.target.value }))}
                              min="1"
                              max="8"
                              required
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="credits">Credits</Label>
                            <Input
                              id="credits"
                              type="number"
                              value={newSubject.credits}
                              onChange={(e) => setNewSubject((prev) => ({ ...prev, credits: e.target.value }))}
                              min="1"
                              max="6"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="type">Type</Label>
                            <Select
                              value={newSubject.type}
                              onValueChange={(value: any) => setNewSubject((prev) => ({ ...prev, type: value }))}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="theory">Theory</SelectItem>
                                <SelectItem value="practical">Practical</SelectItem>
                                <SelectItem value="tutorial">Tutorial</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="classesPerWeek">Classes/Week</Label>
                            <Input
                              id="classesPerWeek"
                              type="number"
                              value={newSubject.classesPerWeek}
                              onChange={(e) => setNewSubject((prev) => ({ ...prev, classesPerWeek: e.target.value }))}
                              min="1"
                              max="10"
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" className="w-full">
                          Add Subject
                        </Button>
                      </form>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Current Subjects</CardTitle>
                      <CardDescription>List of all subjects in the system</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {subjects.map((subject) => (
                          <div key={subject.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium">{subject.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {subject.department} • Sem {subject.semester} • {subject.classesPerWeek} classes/week
                              </div>
                            </div>
                            <Badge
                              variant={
                                subject.type === "theory"
                                  ? "default"
                                  : subject.type === "practical"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {subject.type}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="batches" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Add New Batch
                      </CardTitle>
                      <CardDescription>Add student batches to the scheduling system</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleAddBatch} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="batchName">Batch Name</Label>
                          <Input
                            id="batchName"
                            value={newBatch.name}
                            onChange={(e) => setNewBatch((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder="CS-3A"
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="batchDept">Department</Label>
                            <Select
                              value={newBatch.department}
                              onValueChange={(value) => setNewBatch((prev) => ({ ...prev, department: value }))}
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
                          <div className="space-y-2">
                            <Label htmlFor="batchSemester">Semester</Label>
                            <Input
                              id="batchSemester"
                              type="number"
                              value={newBatch.semester}
                              onChange={(e) => setNewBatch((prev) => ({ ...prev, semester: e.target.value }))}
                              min="1"
                              max="8"
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="strength">Batch Strength</Label>
                          <Input
                            id="strength"
                            type="number"
                            value={newBatch.strength}
                            onChange={(e) => setNewBatch((prev) => ({ ...prev, strength: e.target.value }))}
                            min="1"
                            max="100"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="batchSubjects">Subjects (comma-separated)</Label>
                          <Input
                            id="batchSubjects"
                            value={newBatch.subjects}
                            onChange={(e) => setNewBatch((prev) => ({ ...prev, subjects: e.target.value }))}
                            placeholder="Data Structures, Database Lab"
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Add Batch
                        </Button>
                      </form>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Current Batches</CardTitle>
                      <CardDescription>List of all student batches in the system</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {batches.map((batch) => (
                          <div key={batch.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium">{batch.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {batch.department} • Sem {batch.semester} • {batch.strength} students
                              </div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {batch.subjects.slice(0, 2).map((subject, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {subject}
                                  </Badge>
                                ))}
                                {batch.subjects.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{batch.subjects.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="constraints" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Scheduling Constraints</CardTitle>
                    <CardDescription>Configure special constraints and fixed time slots</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Special Fixed Slots</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Configure subjects that must be scheduled at specific times
                        </p>
                        <Button variant="outline">Add Fixed Slot</Button>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Faculty Constraints</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Set specific constraints for faculty availability
                        </p>
                        <Button variant="outline">Configure Faculty Constraints</Button>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Room Constraints</h4>
                        <p className="text-sm text-muted-foreground mb-4">Set room-specific scheduling constraints</p>
                        <Button variant="outline">Configure Room Constraints</Button>
                      </div>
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
