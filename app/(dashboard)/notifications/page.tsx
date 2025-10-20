"use client"

import { useState } from "react"
import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Bell, Calendar, Clock, Download, Edit, Eye, Plus, RefreshCw, Send, Trash } from "lucide-react"
import { type Notification, notifications } from "@/lib/data"
import { formatDate } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

export default function NotificationsPage() {
  const [data, setData] = useState<Notification[]>(notifications)
  const [activeTab, setActiveTab] = useState("notifications")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const columns: ColumnDef<Notification>[] = [
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => {
        const title = row.getValue("title") as string
        return <div className="font-medium">{title}</div>
      },
    },
    {
      accessorKey: "message",
      header: "Message",
      cell: ({ row }) => {
        const message = row.getValue("message") as string
        return <div className="max-w-md truncate">{message}</div>
      },
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => {
        const type = row.getValue("type") as string
        return (
          <Badge
            variant="outline"
            className={
              type === "Daily"
                ? "bg-blue-50 text-blue-700"
                : type === "Weekly"
                  ? "bg-green-50 text-green-700"
                  : type === "Monthly"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-purple-50 text-purple-700"
            }
          >
            {type}
          </Badge>
        )
      },
    },
    {
      accessorKey: "schedule",
      header: "Schedule",
      cell: ({ row }) => {
        const schedule = row.getValue("schedule") as string
        return <div className="max-w-xs truncate">{schedule}</div>
      },
    },
    {
      accessorKey: "created",
      header: "Created",
      cell: ({ row }) => {
        const date = row.getValue("created") as Date
        return <div>{formatDate(date)}</div>
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        const [isActive, setIsActive] = useState(status === "Active")

        return (
          <div className="flex items-center">
            <Switch checked={isActive} onCheckedChange={setIsActive} className={isActive ? "bg-blue-500" : ""} />
            <span className="ml-2">{isActive ? "Active" : "Inactive"}</span>
          </div>
        )
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const notification = row.original
        return (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Edit className="h-4 w-4 text-blue-500" />
            </Button>
            <Button variant="ghost" size="icon">
              <Trash className="h-4 w-4 text-red-500" />
            </Button>
            <Button variant="ghost" size="icon">
              <Eye className="h-4 w-4 text-green-500" />
            </Button>
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const handleAddNotification = () => {
    setIsAddDialogOpen(false)
    // Add notification logic would go here
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Notifications & Reminders" searchPlaceholder="Search notifications..." />
      <div className="flex-1 p-6 pt-4 bg-slate-50">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Manage Notifications & Reminders</h2>
            <p className="text-muted-foreground">Create and manage notifications and reminders for your users.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-2 rounded-md">
                    <Bell className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">6</p>
                    <p className="text-sm text-muted-foreground">Total Notifications</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-2 rounded-md">
                    <Calendar className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">Active Notifications</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-amber-100 p-2 rounded-md">
                    <Clock className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">Total Reminders</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-100 p-2 rounded-md">
                    <Send className="h-6 w-6 text-cyan-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">4</p>
                    <p className="text-sm text-muted-foreground">Active Reminders</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Tabs defaultValue="notifications" onValueChange={setActiveTab}>
              <TabsList className="bg-white border">
                <TabsTrigger
                  value="notifications"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  Notifications
                </TabsTrigger>
                <TabsTrigger
                  value="reminders"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  Reminders
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Button variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" /> Refresh Data
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" /> Export
                </Button>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="mr-2 h-4 w-4" /> Add Notification
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[525px]">
                  <DialogHeader>
                    <DialogTitle>Add New Notification</DialogTitle>
                    <DialogDescription>Create a new notification or reminder for your users.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" placeholder="Enter notification title" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="Enter notification message" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="type">Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="one-time">One-time</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="schedule">Schedule</Label>
                      <Input id="schedule" placeholder="e.g., 07:00 AM (Every day)" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="active" defaultChecked />
                      <Label htmlFor="active">Active</Label>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddNotification}>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(header.column.columnDef.header, header.getContext())}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row) => (
                      <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={columns.length} className="h-24 text-center">
                        No results.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
