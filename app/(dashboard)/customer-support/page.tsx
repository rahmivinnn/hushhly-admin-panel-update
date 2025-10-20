"use client"

import { useState } from "react"
import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Clock, Filter, MessageSquare, XCircle } from "lucide-react"
import { type Ticket, tickets } from "@/lib/data"
import { formatDate } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

export default function CustomerSupportPage() {
  const [data, setData] = useState<Ticket[]>(tickets)
  const [activeTab, setActiveTab] = useState("all-tickets")

  const columns: ColumnDef<Ticket>[] = [
    {
      accessorKey: "user",
      header: "User",
      cell: ({ row }) => {
        const ticket = row.original
        return (
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gray-200"></div>
            <div>
              <div className="font-medium">{ticket.user}</div>
              <div className="text-sm text-muted-foreground">{ticket.email}</div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "subject",
      header: "Subject",
      cell: ({ row }) => {
        const subject = row.getValue("subject") as string
        return <div className="font-medium">{subject}</div>
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge
            variant="outline"
            className={
              status === "Open"
                ? "bg-blue-50 text-blue-700"
                : status === "In Progress"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-green-50 text-green-700"
            }
          >
            {status}
          </Badge>
        )
      },
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ row }) => {
        const priority = row.getValue("priority") as string
        return (
          <Badge
            variant="outline"
            className={
              priority === "High"
                ? "bg-red-50 text-red-700"
                : priority === "Medium"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-green-50 text-green-700"
            }
          >
            {priority}
          </Badge>
        )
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
      accessorKey: "lastUpdated",
      header: "Last Updated",
      cell: ({ row }) => {
        const date = row.getValue("lastUpdated") as Date
        return <div>{formatDate(date)}</div>
      },
    },
    {
      accessorKey: "assignedTo",
      header: "Assigned To",
      cell: ({ row }) => {
        const assignedTo = row.getValue("assignedTo") as string
        return <div>{assignedTo}</div>
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Customer Support" searchPlaceholder="Search tickets..." />
      <div className="flex-1 p-6 pt-4 bg-slate-50">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Support Tickets</h2>
            <p className="text-muted-foreground">Manage and respond to customer support tickets.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-2 rounded-md">
                    <MessageSquare className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">Total Tickets</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-2 rounded-md">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">2</p>
                    <p className="text-sm text-muted-foreground">Resolved Tickets</p>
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
                    <p className="text-3xl font-bold">1</p>
                    <p className="text-sm text-muted-foreground">In Progress</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 p-2 rounded-md">
                    <XCircle className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">2</p>
                    <p className="text-sm text-muted-foreground">Open Tickets</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Tabs defaultValue="all-tickets" onValueChange={setActiveTab}>
              <TabsList className="bg-white border">
                <TabsTrigger
                  value="all-tickets"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  All Tickets
                </TabsTrigger>
                <TabsTrigger value="open" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
                  Open
                </TabsTrigger>
                <TabsTrigger
                  value="in-progress"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  In Progress
                </TabsTrigger>
                <TabsTrigger
                  value="closed"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  Closed
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex justify-end">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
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
