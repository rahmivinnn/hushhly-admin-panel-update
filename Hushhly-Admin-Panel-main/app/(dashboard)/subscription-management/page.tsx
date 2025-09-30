"use client"

import { useState } from "react"
import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, CreditCard, Download, Users } from "lucide-react"
import { type Subscription, subscriptions } from "@/lib/data"
import { formatDate } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

export default function SubscriptionManagementPage() {
  const [data, setData] = useState<Subscription[]>(subscriptions)
  const [activeTab, setActiveTab] = useState("all-subscriptions")

  const columns: ColumnDef<Subscription>[] = [
    {
      accessorKey: "user",
      header: "User",
      cell: ({ row }) => {
        const subscription = row.original
        return (
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gray-200"></div>
            <div>
              <div className="font-medium">{subscription.user}</div>
              <div className="text-sm text-muted-foreground">{subscription.email}</div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "plan",
      header: "Plan",
      cell: ({ row }) => {
        const plan = row.getValue("plan") as string
        return (
          <Badge
            variant="outline"
            className={plan === "Monthly" ? "bg-blue-50" : plan === "Yearly" ? "bg-green-50" : "bg-purple-50"}
          >
            {plan}
          </Badge>
        )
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
              status === "Active"
                ? "bg-green-50 text-green-700"
                : status === "Cancelled"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-red-50 text-red-700"
            }
          >
            {status}
          </Badge>
        )
      },
    },
    {
      accessorKey: "startDate",
      header: "Start Date",
      cell: ({ row }) => {
        const date = row.getValue("startDate") as Date
        return <div>{formatDate(date)}</div>
      },
    },
    {
      accessorKey: "nextBillingDate",
      header: "Next Billing",
      cell: ({ row }) => {
        const date = row.getValue("nextBillingDate") as Date
        return <div>{formatDate(date)}</div>
      },
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }) => {
        const amount = row.getValue("amount") as number
        const plan = row.getValue("plan") as string
        return (
          <div>
            ${amount.toFixed(2)}
            {plan === "Monthly" ? "/mo" : plan === "Yearly" ? "/yr" : ""}
          </div>
        )
      },
    },
    {
      accessorKey: "paymentMethod",
      header: "Payment Method",
      cell: ({ row }) => {
        const paymentMethod = row.getValue("paymentMethod") as string
        return (
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-muted-foreground" />
            <span>{paymentMethod}</span>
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

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="Subscription Management" searchPlaceholder="Search subscribers..." />
      <div className="flex-1 p-6 pt-4 bg-slate-50">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Subscription Overview</h2>
            <p className="text-muted-foreground">Manage and monitor all subscription plans and payments.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-2 rounded-md">
                    <Users className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">6</p>
                    <p className="text-sm text-muted-foreground">Active Subscriptions</p>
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
                    <p className="text-3xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">Monthly Plans</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-amber-100 p-2 rounded-md">
                    <Calendar className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">Yearly Plans</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-100 p-2 rounded-md">
                    <CreditCard className="h-6 w-6 text-cyan-500" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">$0.00</p>
                    <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Tabs defaultValue="all-subscriptions" onValueChange={setActiveTab}>
              <TabsList className="bg-white border">
                <TabsTrigger
                  value="all-subscriptions"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  All Subscriptions
                </TabsTrigger>
                <TabsTrigger
                  value="active"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  Active
                </TabsTrigger>
                <TabsTrigger
                  value="cancelled"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  Cancelled
                </TabsTrigger>
                <TabsTrigger
                  value="expired"
                  className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  Expired
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">Subscription Details</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" /> Export
                </Button>
                <div className="flex items-center gap-2">
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All Plans" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Plans</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                      <SelectItem value="lifetime">Lifetime</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All Payment Methods" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Payment Methods</SelectItem>
                      <SelectItem value="credit-card">Credit Card</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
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
