"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { DatePickerWithRange } from "@/components/date-picker"
import { Download, ArrowUpRight } from "lucide-react"
import { RetentionHeatmap } from "@/components/retention-heatmap"
import { RetentionChart } from "@/components/retention-chart"
import { CohortTable } from "@/components/cohort-table"

export default function UserRetentionPage() {
  const [timeRange, setTimeRange] = useState("last-90-days")
  const [cohortType, setCohortType] = useState("weekly")
  const [userSegment, setUserSegment] = useState("all")
  const [dateRange, setDateRange] = useState({ from: undefined, to: undefined })

  return (
    <div className="container mx-auto py-6 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Retention</h1>
          <p className="text-muted-foreground">Track how users engage with your app over time</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Retention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">68%</div>
              <div className="flex items-center text-green-500 text-sm">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span>+4.3%</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">30-day retention rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">New User Retention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">54%</div>
              <div className="flex items-center text-green-500 text-sm">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span>+2.1%</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">First-time users who return</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">12%</div>
              <div className="flex items-center text-green-500 text-sm">
                <ArrowUpRight className="h-4 w-4 mr-1" transform="rotate(180)" />
                <span>-1.8%</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Monthly user churn</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">5.3</div>
              <div className="flex items-center text-green-500 text-sm">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span>+0.7</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Sessions per user per week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Analysis Period</CardTitle>
          </CardHeader>
          <CardContent>
            <DatePickerWithRange date={dateRange} setDate={setDateRange} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Select value={userSegment} onValueChange={setUserSegment}>
              <SelectTrigger>
                <SelectValue placeholder="Select user segment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="new">New Users</SelectItem>
                <SelectItem value="returning">Returning Users</SelectItem>
                <SelectItem value="premium">Premium Users</SelectItem>
                <SelectItem value="free">Free Users</SelectItem>
              </SelectContent>
            </Select>
            <Select value={cohortType} onValueChange={setCohortType}>
              <SelectTrigger>
                <SelectValue placeholder="Select cohort type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily Cohorts</SelectItem>
                <SelectItem value="weekly">Weekly Cohorts</SelectItem>
                <SelectItem value="monthly">Monthly Cohorts</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="cohort-analysis">
        <TabsList className="grid w-full grid-cols-3 md:w-auto">
          <TabsTrigger value="cohort-analysis">Cohort Analysis</TabsTrigger>
          <TabsTrigger value="retention-curve">Retention Curve</TabsTrigger>
          <TabsTrigger value="user-lifecycle">User Lifecycle</TabsTrigger>
        </TabsList>

        <TabsContent value="cohort-analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cohort Retention Analysis</CardTitle>
              <CardDescription>
                Track how users from different time periods continue to engage with your app
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <RetentionHeatmap cohortType={cohortType} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cohort Details</CardTitle>
              <CardDescription>Detailed retention data for each cohort</CardDescription>
            </CardHeader>
            <CardContent>
              <CohortTable cohortType={cohortType} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="retention-curve" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Retention Curve</CardTitle>
              <CardDescription>How user retention changes over time</CardDescription>
            </CardHeader>
            <CardContent className="h-96 pt-4">
              <RetentionChart userSegment={userSegment} />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Retention by User Type</CardTitle>
                <CardDescription>Compare retention across different user segments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">New Users</p>
                      <p className="text-sm font-medium">54%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: "54%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Returning Users</p>
                      <p className="text-sm font-medium">72%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "72%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Premium Users</p>
                      <p className="text-sm font-medium">86%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-purple-500 h-2.5 rounded-full" style={{ width: "86%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Free Users</p>
                      <p className="text-sm font-medium">48%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: "48%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Retention by Program Type</CardTitle>
                <CardDescription>How different programs affect user retention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Mindfulness Programs</p>
                      <p className="text-sm font-medium">76%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: "76%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Sleep Programs</p>
                      <p className="text-sm font-medium">82%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: "82%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Stress Relief Programs</p>
                      <p className="text-sm font-medium">68%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: "68%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Focus Programs</p>
                      <p className="text-sm font-medium">64%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: "64%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="user-lifecycle" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Lifecycle Stages</CardTitle>
              <CardDescription>Distribution of users across different lifecycle stages</CardDescription>
            </CardHeader>
            <CardContent className="h-80 pt-4">
              <div className="h-full w-full flex items-center justify-center">
                <svg className="w-full h-full max-w-lg" viewBox="0 0 500 300">
                  {/* Lifecycle funnel */}
                  <path d="M50,50 L450,50 L400,100 L100,100 Z" fill="#3b82f6" />
                  <path d="M100,110 L400,110 L350,160 L150,160 Z" fill="#10b981" />
                  <path d="M150,170 L350,170 L300,220 L200,220 Z" fill="#f59e0b" />
                  <path d="M200,230 L300,230 L275,280 L225,280 Z" fill="#8b5cf6" />

                  {/* Labels */}
                  <text x="250" y="80" fontSize="14" fill="white" textAnchor="middle">
                    New Users (100%)
                  </text>
                  <text x="250" y="140" fontSize="14" fill="white" textAnchor="middle">
                    Engaged Users (75%)
                  </text>
                  <text x="250" y="200" fontSize="14" fill="white" textAnchor="middle">
                    Regular Users (45%)
                  </text>
                  <text x="250" y="260" fontSize="14" fill="white" textAnchor="middle">
                    Power Users (25%)
                  </text>
                </svg>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>User Journey Milestones</CardTitle>
                <CardDescription>Key milestones in the user journey</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-4">
                      1
                    </div>
                    <div>
                      <p className="font-medium">First Session</p>
                      <p className="text-sm text-muted-foreground">100% of users</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold mr-4">
                      2
                    </div>
                    <div>
                      <p className="font-medium">Program Enrollment</p>
                      <p className="text-sm text-muted-foreground">68% of users</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold mr-4">
                      3
                    </div>
                    <div>
                      <p className="font-medium">Program Completion</p>
                      <p className="text-sm text-muted-foreground">42% of users</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold mr-4">
                      4
                    </div>
                    <div>
                      <p className="font-medium">Multiple Programs</p>
                      <p className="text-sm text-muted-foreground">28% of users</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold mr-4">
                      5
                    </div>
                    <div>
                      <p className="font-medium">Premium Conversion</p>
                      <p className="text-sm text-muted-foreground">18% of users</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Retention Drivers</CardTitle>
                <CardDescription>Features that drive user retention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Program Completion</p>
                      <p className="text-sm font-medium">+45%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Users who complete programs have 45% higher retention
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Daily Streaks</p>
                      <p className="text-sm font-medium">+38%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "78%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground">Users with 7+ day streaks have 38% higher retention</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Social Features</p>
                      <p className="text-sm font-medium">+25%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-purple-500 h-2.5 rounded-full" style={{ width: "65%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Users who engage with social features have 25% higher retention
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Reminders</p>
                      <p className="text-sm font-medium">+20%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Users with active reminders have 20% higher retention
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
