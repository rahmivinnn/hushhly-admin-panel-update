"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Banknote,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Download,
  Filter,
} from "lucide-react"

interface Transaction {
  id: string
  type: "revenue" | "withdrawal" | "refund"
  amount: number
  description: string
  date: string
  status: "completed" | "pending" | "failed"
  method: string
}

interface BankAccount {
  id: string
  name: string
  accountNumber: string
  balance: number
  type: "checking" | "savings"
  isDefault: boolean
}

export default function FinancialManagementContent() {
  const [activeTab, setActiveTab] = useState("overview")

  // Sample data
  const stats = {
    totalRevenue: 125430.5,
    monthlyRevenue: 12543.25,
    pendingWithdrawals: 2340.75,
    availableBalance: 98756.0,
  }

  const recentTransactions: Transaction[] = [
    {
      id: "txn-1",
      type: "revenue",
      amount: 29.99,
      description: "Premium subscription - John Doe",
      date: "2024-01-20",
      status: "completed",
      method: "Credit Card",
    },
    {
      id: "txn-2",
      type: "revenue",
      amount: 9.99,
      description: "Monthly subscription - Jane Smith",
      date: "2024-01-20",
      status: "completed",
      method: "PayPal",
    },
    {
      id: "txn-3",
      type: "withdrawal",
      amount: 5000.0,
      description: "Monthly withdrawal to bank account",
      date: "2024-01-19",
      status: "pending",
      method: "Bank Transfer",
    },
    {
      id: "txn-4",
      type: "refund",
      amount: 29.99,
      description: "Refund - Premium subscription",
      date: "2024-01-18",
      status: "completed",
      method: "Credit Card",
    },
    {
      id: "txn-5",
      type: "revenue",
      amount: 19.99,
      description: "Annual subscription - Mike Johnson",
      date: "2024-01-18",
      status: "completed",
      method: "Apple Pay",
    },
  ]

  const bankAccounts: BankAccount[] = [
    {
      id: "acc-1",
      name: "Business Checking",
      accountNumber: "****1234",
      balance: 45230.75,
      type: "checking",
      isDefault: true,
    },
    {
      id: "acc-2",
      name: "Business Savings",
      accountNumber: "****5678",
      balance: 125430.5,
      type: "savings",
      isDefault: false,
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "revenue":
        return <ArrowUpRight className="h-4 w-4 text-green-600" />
      case "withdrawal":
        return <ArrowDownRight className="h-4 w-4 text-blue-600" />
      case "refund":
        return <ArrowDownRight className="h-4 w-4 text-red-600" />
      default:
        return <DollarSign className="h-4 w-4" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default">Completed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
          <TabsTrigger value="accounts">Bank Accounts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Financial Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="inline h-3 w-3 mr-1" />
                  +20.1% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.monthlyRevenue)}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="inline h-3 w-3 mr-1" />
                  +15.3% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Withdrawals</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.pendingWithdrawals)}</div>
                <p className="text-xs text-muted-foreground">2 pending transactions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
                <Banknote className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.availableBalance)}</div>
                <p className="text-xs text-muted-foreground">Ready for withdrawal</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest financial activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <p className="text-sm font-medium">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {transaction.date} • {transaction.method}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-sm font-medium ${
                          transaction.type === "revenue"
                            ? "text-green-600"
                            : transaction.type === "refund"
                              ? "text-red-600"
                              : "text-blue-600"
                        }`}
                      >
                        {transaction.type === "revenue" ? "+" : "-"}
                        {formatCurrency(transaction.amount)}
                      </span>
                      {getStatusBadge(transaction.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Transactions</CardTitle>
                  <CardDescription>Complete transaction history</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <p className="text-sm font-medium">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {transaction.date} • {transaction.method}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-sm font-medium ${
                          transaction.type === "revenue"
                            ? "text-green-600"
                            : transaction.type === "refund"
                              ? "text-red-600"
                              : "text-blue-600"
                        }`}
                      >
                        {transaction.type === "revenue" ? "+" : "-"}
                        {formatCurrency(transaction.amount)}
                      </span>
                      {getStatusBadge(transaction.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdrawals" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Withdrawals</CardTitle>
                  <CardDescription>Manage your fund withdrawals</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Withdrawal
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="amount">Withdrawal Amount</Label>
                    <Input id="amount" placeholder="Enter amount" type="number" />
                  </div>
                  <div>
                    <Label htmlFor="account">Bank Account</Label>
                    <select className="w-full p-2 border rounded-md">
                      {bankAccounts.map((account) => (
                        <option key={account.id} value={account.id}>
                          {account.name} ({account.accountNumber})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <Button className="w-full">Request Withdrawal</Button>
              </div>

              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-medium">Recent Withdrawals</h3>
                {recentTransactions
                  .filter((t) => t.type === "withdrawal")
                  .map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <ArrowDownRight className="h-4 w-4 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground">
                            {transaction.date} • {transaction.method}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-blue-600">-{formatCurrency(transaction.amount)}</span>
                        {getStatusBadge(transaction.status)}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bank Accounts</CardTitle>
                  <CardDescription>Manage your connected bank accounts</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Account
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <CreditCard className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{account.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {account.accountNumber} • {account.type}
                          {account.isDefault && " • Default"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatCurrency(account.balance)}</p>
                      <p className="text-xs text-muted-foreground">Available Balance</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
