"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Progress } from "@/components/ui/progress"
import { formatDate } from "@/lib/utils"
import { bankAccounts, financialStats, transactions, type Transaction, type BankAccount } from "@/lib/data"
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  BanknoteIcon,
  Calendar,
  Check,
  CreditCard,
  DollarSign,
  Download,
  Filter,
  Loader2,
  Plus,
  RefreshCw,
  Wallet,
} from "lucide-react"

export function FinancialManagementTabs() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false)
  const [isAddBankDialogOpen, setIsAddBankDialogOpen] = useState(false)
  const [isConfirmWithdrawalOpen, setIsConfirmWithdrawalOpen] = useState(false)
  const [isWithdrawalSuccessOpen, setIsWithdrawalSuccessOpen] = useState(false)
  const [withdrawalAmount, setWithdrawalAmount] = useState("")
  const [selectedBank, setSelectedBank] = useState(bankAccounts[0].id)
  const [withdrawalNote, setWithdrawalNote] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [newTransaction, setNewTransaction] = useState<Transaction | null>(null)
  const [localTransactions, setLocalTransactions] = useState<Transaction[]>(transactions)
  const [localBankAccounts, setLocalBankAccounts] = useState<BankAccount[]>(bankAccounts)
  const [newBankName, setNewBankName] = useState("")
  const [newAccountNumber, setNewAccountNumber] = useState("")
  const [newAccountHolder, setNewAccountHolder] = useState("Hushhly Inc.")
  const [isAddingBank, setIsAddingBank] = useState(false)

  const handleWithdrawalSubmit = () => {
    setIsWithdrawDialogOpen(false)
    setIsConfirmWithdrawalOpen(true)
  }

  const handleConfirmWithdrawal = () => {
    setIsProcessing(true)
    setIsConfirmWithdrawalOpen(false)

    // Simulate processing delay
    setTimeout(() => {
      const amount = Number.parseFloat(withdrawalAmount)
      const selectedBankAccount = localBankAccounts.find((bank) => bank.id === selectedBank)

      const newTxn: Transaction = {
        id: `txn-${localTransactions.length + 1}`,
        type: "Withdrawal",
        amount: amount,
        status: "Processing",
        date: new Date(),
        description: `Withdrawal to ${selectedBankAccount?.bankName} (${selectedBankAccount?.accountNumber})`,
        bankInfo: `${selectedBankAccount?.bankName} - ${selectedBankAccount?.accountNumber}`,
        estimatedArrival: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      }

      setLocalTransactions([newTxn, ...localTransactions])
      setNewTransaction(newTxn)
      setIsProcessing(false)
      setIsWithdrawalSuccessOpen(true)
      setWithdrawalAmount("")
      setWithdrawalNote("")
    }, 2000)
  }

  const handleAddBank = () => {
    setIsAddingBank(true)

    // Simulate processing delay
    setTimeout(() => {
      const newBank: BankAccount = {
        id: `bank-${localBankAccounts.length + 1}`,
        bankName: newBankName,
        accountNumber: `••••••${newAccountNumber.slice(-4)}`,
        accountHolderName: newAccountHolder,
        isDefault: false,
      }

      setLocalBankAccounts([...localBankAccounts, newBank])
      setIsAddingBank(false)
      setIsAddBankDialogOpen(false)
      setNewBankName("")
      setNewAccountNumber("")
      setNewAccountHolder("Hushhly Inc.")
    }, 1500)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-500">Completed</Badge>
      case "Pending":
        return (
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
            Pending
          </Badge>
        )
      case "Processing":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Processing
          </Badge>
        )
      case "Failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "Subscription":
        return <CreditCard className="h-5 w-5 text-green-500" />
      case "Withdrawal":
        return <ArrowUpFromLine className="h-5 w-5 text-amber-500" />
      case "Refund":
        return <ArrowDownToLine className="h-5 w-5 text-red-500" />
      default:
        return <DollarSign className="h-5 w-5 text-blue-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 responsive-grid mt-6">
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <Card className="overflow-hidden transition-all duration-300 hover:shadow-md hover:border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-2 rounded-md">
                  <DollarSign className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold">${financialStats.totalRevenue.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
          <Card className="overflow-hidden transition-all duration-300 hover:shadow-md hover:border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-2 rounded-md">
                  <Wallet className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold">${financialStats.availableBalance.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Available Balance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
          <Card className="overflow-hidden transition-all duration-300 hover:shadow-md hover:border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 p-2 rounded-md">
                  <BanknoteIcon className="h-6 w-6 text-amber-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold">${financialStats.pendingWithdrawals.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Pending Withdrawals</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300">
          <Card className="overflow-hidden transition-all duration-300 hover:shadow-md hover:border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-cyan-100 p-2 rounded-md">
                  <Calendar className="h-6 w-6 text-cyan-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold">
                    {financialStats.monthlySubscriptions + financialStats.yearlySubscriptions}
                  </p>
                  <p className="text-sm text-muted-foreground">Active Subscriptions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Subscription Revenue</CardTitle>
            <CardDescription>Monthly and yearly subscription revenue breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium">Monthly Plan</h3>
                    <p className="text-sm text-muted-foreground">$5.99 per month</p>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    {financialStats.monthlySubscriptions} Active
                  </Badge>
                </div>
                <Progress value={8.3} className="h-2" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-medium">${financialStats.monthlyRevenue.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium">Yearly Plan</h3>
                    <p className="text-sm text-muted-foreground">$59.99 per year</p>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    {financialStats.yearlySubscriptions} Active
                  </Badge>
                </div>
                <Progress value={91.7} className="h-2" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-medium">${financialStats.yearlyRevenue.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <Dialog open={isWithdrawDialogOpen} onOpenChange={setIsWithdrawDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700 transition-all duration-300">
              <ArrowUpFromLine className="mr-2 h-4 w-4" /> Withdraw Funds
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] animate-in fade-in zoom-in-95 duration-300">
            <DialogHeader>
              <DialogTitle>Withdraw Funds</DialogTitle>
              <DialogDescription>
                Transfer your available balance to your bank account. Processing takes 2-3 business days.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="amount">Amount (USD)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-500">$</span>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    min="1"
                    max={financialStats.availableBalance}
                    placeholder="0.00"
                    className="pl-7"
                    value={withdrawalAmount}
                    onChange={(e) => setWithdrawalAmount(e.target.value)}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Available balance: ${financialStats.availableBalance.toFixed(2)}
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bank">Bank Account</Label>
                <Select value={selectedBank} onValueChange={setSelectedBank}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank account" />
                  </SelectTrigger>
                  <SelectContent>
                    {localBankAccounts.map((bank) => (
                      <SelectItem key={bank.id} value={bank.id}>
                        {bank.bankName} ({bank.accountNumber}){bank.isDefault && " - Default"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  className="mt-2"
                  onClick={() => {
                    setIsWithdrawDialogOpen(false)
                    setIsAddBankDialogOpen(true)
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" /> Add New Bank Account
                </Button>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="note">Note (Optional)</Label>
                <Input
                  id="note"
                  placeholder="Add a note for your records"
                  value={withdrawalNote}
                  onChange={(e) => setWithdrawalNote(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsWithdrawDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleWithdrawalSubmit}
                disabled={
                  !withdrawalAmount ||
                  Number.parseFloat(withdrawalAmount) <= 0 ||
                  Number.parseFloat(withdrawalAmount) > financialStats.availableBalance
                }
              >
                Continue
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isAddBankDialogOpen} onOpenChange={setIsAddBankDialogOpen}>
          <DialogContent className="sm:max-w-[500px] animate-in fade-in zoom-in-95 duration-300">
            <DialogHeader>
              <DialogTitle>Add Bank Account</DialogTitle>
              <DialogDescription>Add a new bank account to withdraw your funds to.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="bankName">Bank Name</Label>
                <Input
                  id="bankName"
                  placeholder="Enter bank name"
                  value={newBankName}
                  onChange={(e) => setNewBankName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input
                  id="accountNumber"
                  placeholder="Enter account number"
                  value={newAccountNumber}
                  onChange={(e) => setNewAccountNumber(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="accountHolder">Account Holder Name</Label>
                <Input
                  id="accountHolder"
                  placeholder="Enter account holder name"
                  value={newAccountHolder}
                  onChange={(e) => setNewAccountHolder(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddBankDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleAddBank}
                disabled={!newBankName || !newAccountNumber || !newAccountHolder || isAddingBank}
              >
                {isAddingBank ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  "Add Bank Account"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog open={isConfirmWithdrawalOpen} onOpenChange={setIsConfirmWithdrawalOpen}>
          <AlertDialogContent className="animate-in fade-in zoom-in-95 duration-300">
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Withdrawal</AlertDialogTitle>
              <AlertDialogDescription>
                You are about to withdraw ${Number.parseFloat(withdrawalAmount).toFixed(2)} to your bank account. This
                process will take 2-3 business days to complete.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="py-4">
              <div className="rounded-lg border p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="font-medium">${Number.parseFloat(withdrawalAmount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Bank Account</span>
                  <span className="font-medium">
                    {localBankAccounts.find((bank) => bank.id === selectedBank)?.bankName} (
                    {localBankAccounts.find((bank) => bank.id === selectedBank)?.accountNumber})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Processing Time</span>
                  <span className="font-medium">2-3 business days</span>
                </div>
                {withdrawalNote && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Note</span>
                    <span className="font-medium">{withdrawalNote}</span>
                  </div>
                )}
              </div>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmWithdrawal} disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm Withdrawal"
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog open={isWithdrawalSuccessOpen} onOpenChange={setIsWithdrawalSuccessOpen}>
          <AlertDialogContent className="animate-in fade-in zoom-in-95 duration-300">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center">
                <Check className="mr-2 h-5 w-5 text-green-500" />
                Withdrawal Initiated
              </AlertDialogTitle>
              <AlertDialogDescription>
                Your withdrawal request for ${Number.parseFloat(withdrawalAmount).toFixed(2)} has been initiated. The
                funds will be transferred to your bank account within 2-3 business days.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="py-4">
              <div className="rounded-lg border p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Transaction ID</span>
                  <span className="font-medium">{newTransaction?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    Processing
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Estimated Arrival</span>
                  <span className="font-medium">
                    {newTransaction?.estimatedArrival ? formatDate(newTransaction.estimatedArrival) : "2-3 days"}
                  </span>
                </div>
              </div>
            </div>
            <AlertDialogFooter>
              <AlertDialogAction>Done</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <div className="flex items-center gap-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
        <Tabs defaultValue="overview" onValueChange={setActiveTab}>
          <TabsList className="bg-white border">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="transactions"
              className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              Transactions
            </TabsTrigger>
            <TabsTrigger
              value="bank-accounts"
              className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              Bank Accounts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Overview content */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Breakdown</CardTitle>
                <CardDescription>Monthly vs. Yearly subscription revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <svg className="w-full h-full" viewBox="0 0 600 300">
                    {/* Pie chart */}
                    <circle cx="300" cy="150" r="100" fill="#e2e8f0" />
                    <path
                      d="M300,150 L300,50 A100,100 0 0,1 391.7,191.7 Z"
                      fill="#3b82f6"
                      className="animate-draw-path"
                    />
                    <path
                      d="M300,150 L391.7,191.7 A100,100 0 1,1 300,50 Z"
                      fill="#22c55e"
                      className="animate-draw-path"
                    />

                    {/* Labels */}
                    <text x="180" y="150" fontSize="14" fill="#64748b" textAnchor="end">
                      Monthly
                    </text>
                    <text x="180" y="170" fontSize="12" fill="#64748b" textAnchor="end">
                      $5.99 (8.3%)
                    </text>

                    <text x="420" y="150" fontSize="14" fill="#64748b" textAnchor="start">
                      Yearly
                    </text>
                    <text x="420" y="170" fontSize="12" fill="#64748b" textAnchor="start">
                      $59.99 (91.7%)
                    </text>

                    {/* Legend */}
                    <rect x="260" y="230" width="15" height="15" fill="#3b82f6" />
                    <text x="285" y="242" fontSize="12" fill="#64748b">
                      Monthly ($5.99)
                    </text>

                    <rect x="260" y="260" width="15" height="15" fill="#22c55e" />
                    <text x="285" y="272" fontSize="12" fill="#64748b">
                      Yearly ($59.99)
                    </text>
                  </svg>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your most recent financial activities</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {localTransactions.slice(0, 5).map((transaction) => (
                      <TableRow key={transaction.id} className="transition-colors hover:bg-slate-50">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTransactionIcon(transaction.type)}
                            <span>{transaction.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">{transaction.description}</TableCell>
                        <TableCell>{formatDate(transaction.date)}</TableCell>
                        <TableCell className="font-medium">
                          {transaction.type === "Withdrawal" ? "-" : ""}${transaction.amount.toFixed(2)}
                        </TableCell>
                        <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      </TableRow>
                    ))}
                    {localTransactions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No transactions found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button variant="outline" size="sm" onClick={() => setActiveTab("transactions")}>
                  View All Transactions
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Transactions</CardTitle>
                <CardDescription>Complete history of your financial activities</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {localTransactions.map((transaction) => (
                      <TableRow key={transaction.id} className="transition-colors hover:bg-slate-50">
                        <TableCell className="font-mono text-xs">{transaction.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTransactionIcon(transaction.type)}
                            <span>{transaction.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">{transaction.description}</TableCell>
                        <TableCell>{formatDate(transaction.date)}</TableCell>
                        <TableCell className="font-medium">
                          {transaction.type === "Withdrawal" ? "-" : ""}${transaction.amount.toFixed(2)}
                        </TableCell>
                        <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      </TableRow>
                    ))}
                    {localTransactions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No transactions found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bank-accounts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Bank Accounts</CardTitle>
                <CardDescription>Manage your connected bank accounts for withdrawals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {localBankAccounts.map((bank) => (
                    <div
                      key={bank.id}
                      className="flex items-center justify-between p-4 border rounded-lg transition-all duration-300 hover:shadow-sm hover:border-blue-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-2 rounded-full">
                          <BanknoteIcon className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                          <h3 className="font-medium">{bank.bankName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {bank.accountNumber} • {bank.accountHolderName}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {bank.isDefault && (
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            Default
                          </Badge>
                        )}
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        {!bank.isDefault && (
                          <Button variant="outline" size="sm">
                            Set as Default
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={() => setIsAddBankDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" /> Add Bank Account
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
