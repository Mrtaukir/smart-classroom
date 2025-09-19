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
import { Plus, Edit, Trash2, Building, Users, Monitor } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Classroom {
  id: string
  name: string
  capacity: number
  type: string
  building: string
  floor: number
  equipment: string[]
  status: "available" | "occupied" | "maintenance"
}

export default function ClassroomsPage() {
  const [userRole, setUserRole] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [classrooms, setClassrooms] = useState<Classroom[]>([
    {
      id: "1",
      name: "A-101",
      capacity: 60,
      type: "Lecture Hall",
      building: "Academic Block A",
      floor: 1,
      equipment: ["Projector", "Whiteboard", "AC"],
      status: "available",
    },
    {
      id: "2",
      name: "B-205",
      capacity: 40,
      type: "Computer Lab",
      building: "Academic Block B",
      floor: 2,
      equipment: ["Computers", "Projector", "AC"],
      status: "occupied",
    },
    {
      id: "3",
      name: "C-301",
      capacity: 80,
      type: "Auditorium",
      building: "Academic Block C",
      floor: 3,
      equipment: ["Sound System", "Projector", "Stage"],
      status: "available",
    },
  ])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingClassroom, setEditingClassroom] = useState<Classroom | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    capacity: "",
    type: "",
    building: "",
    floor: "",
    equipment: "",
    status: "available" as const,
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

    const newClassroom: Classroom = {
      id: editingClassroom?.id || Date.now().toString(),
      name: formData.name,
      capacity: Number.parseInt(formData.capacity),
      type: formData.type,
      building: formData.building,
      floor: Number.parseInt(formData.floor),
      equipment: formData.equipment.split(",").map((item) => item.trim()),
      status: formData.status,
    }

    if (editingClassroom) {
      setClassrooms((prev) => prev.map((room) => (room.id === editingClassroom.id ? newClassroom : room)))
    } else {
      setClassrooms((prev) => [...prev, newClassroom])
    }

    setIsDialogOpen(false)
    setEditingClassroom(null)
    setFormData({
      name: "",
      capacity: "",
      type: "",
      building: "",
      floor: "",
      equipment: "",
      status: "available",
    })
  }

  const handleEdit = (classroom: Classroom) => {
    setEditingClassroom(classroom)
    setFormData({
      name: classroom.name,
      capacity: classroom.capacity.toString(),
      type: classroom.type,
      building: classroom.building,
      floor: classroom.floor.toString(),
      equipment: classroom.equipment.join(", "),
      status: classroom.status,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setClassrooms((prev) => prev.filter((room) => room.id !== id))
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
                <h1 className="text-3xl font-bold text-foreground">Classroom Management</h1>
                <p className="text-muted-foreground">Manage classroom resources and availability</p>
              </div>

              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Classroom
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{editingClassroom ? "Edit Classroom" : "Add New Classroom"}</DialogTitle>
                    <DialogDescription>
                      {editingClassroom ? "Update classroom details" : "Enter classroom information"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Room Name</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., A-101"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="capacity">Capacity</Label>
                        <Input
                          id="capacity"
                          type="number"
                          value={formData.capacity}
                          onChange={(e) => setFormData((prev) => ({ ...prev, capacity: e.target.value }))}
                          placeholder="60"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="type">Room Type</Label>
                      <Select
                        value={formData.type}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select room type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Lecture Hall">Lecture Hall</SelectItem>
                          <SelectItem value="Computer Lab">Computer Lab</SelectItem>
                          <SelectItem value="Laboratory">Laboratory</SelectItem>
                          <SelectItem value="Auditorium">Auditorium</SelectItem>
                          <SelectItem value="Seminar Room">Seminar Room</SelectItem>
                          <SelectItem value="Tutorial Room">Tutorial Room</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="building">Building</Label>
                        <Input
                          id="building"
                          value={formData.building}
                          onChange={(e) => setFormData((prev) => ({ ...prev, building: e.target.value }))}
                          placeholder="Academic Block A"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="floor">Floor</Label>
                        <Input
                          id="floor"
                          type="number"
                          value={formData.floor}
                          onChange={(e) => setFormData((prev) => ({ ...prev, floor: e.target.value }))}
                          placeholder="1"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="equipment">Equipment (comma-separated)</Label>
                      <Input
                        id="equipment"
                        value={formData.equipment}
                        onChange={(e) => setFormData((prev) => ({ ...prev, equipment: e.target.value }))}
                        placeholder="Projector, Whiteboard, AC"
                      />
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
                          <SelectItem value="available">Available</SelectItem>
                          <SelectItem value="occupied">Occupied</SelectItem>
                          <SelectItem value="maintenance">Under Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" className="w-full">
                      {editingClassroom ? "Update Classroom" : "Add Classroom"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Classrooms</CardTitle>
                  <Building className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{classrooms.length}</div>
                  <p className="text-xs text-muted-foreground">Across all buildings</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Available Now</CardTitle>
                  <Users className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {classrooms.filter((room) => room.status === "available").length}
                  </div>
                  <p className="text-xs text-muted-foreground">Ready for scheduling</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
                  <Monitor className="h-4 w-4 text-chart-1" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{classrooms.reduce((sum, room) => sum + room.capacity, 0)}</div>
                  <p className="text-xs text-muted-foreground">Students can be accommodated</p>
                </CardContent>
              </Card>
            </div>

            {/* Classrooms Table */}
            <Card>
              <CardHeader>
                <CardTitle>Classroom Details</CardTitle>
                <CardDescription>Complete list of all classrooms and their specifications</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Room Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Building</TableHead>
                      <TableHead>Capacity</TableHead>
                      <TableHead>Equipment</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classrooms.map((classroom) => (
                      <TableRow key={classroom.id}>
                        <TableCell className="font-medium">{classroom.name}</TableCell>
                        <TableCell>{classroom.type}</TableCell>
                        <TableCell>
                          {classroom.building} - Floor {classroom.floor}
                        </TableCell>
                        <TableCell>{classroom.capacity}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {classroom.equipment.slice(0, 2).map((item, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                            {classroom.equipment.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{classroom.equipment.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              classroom.status === "available"
                                ? "default"
                                : classroom.status === "occupied"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {classroom.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleEdit(classroom)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(classroom.id)}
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
