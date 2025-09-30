"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, Download, Filter, Users, Activity, Award } from "lucide-react"

interface ProgramAnalyticsProps {
  programId?: string
  className?: string
}

// Sample data for analytics
const generateSampleData = (programId?: string) => {
  // Generate sample data for the specified program or overall data if no program is specified
  const startDate = new Date(2025, 3, 1)
  const endDate = new Date(2025, 3, 19)

  // Generate daily data points between start and end dates
  const dailyData = []
  const currentDate = new Date(startDate)
  while (currentDate <= endDate) {
    dailyData.push({
      date: new Date(currentDate),
      newEnrollments: Math.floor(Math.random() * 15) + 5,
      activeUsers: Math.floor(Math.random() * 50) + 20,
      completions: Math.floor(Math.random() * 8) + 2,
    })
    currentDate.setDate(currentDate.getDate() + 1)
  }

  // Generate completion data for each day of the program
  const dayCompletionData = []
  for (let i = 1; i <= 7; i++) {
    dayCompletionData.push({
      day: i,
      completionRate: 100 - i * 8 + Math.floor(Math.random() * 5),
      averageRating: (5 - i * 0.2 + Math.random() * 0.4).toFixed(1),
      averageDuration: Math.floor(Math.random() * 3) + (8 - i),
    })
  }

  // Generate user segments
  const userSegments = [
    { segment: "New Users", percentage: 35 },
    { segment: "Returning Users", percentage: 45 },
    { segment: "Premium Users", percentage: 20 },
  ]

  // Generate top programs if no specific program is provided
  const topPrograms = [
    { id: "prog-2", name: "Stress Relief Week", enrollments: 245, completionRate: 68, rating: 4.8 },
    { id: "prog-1", name: "7 Days of Mindfulness", enrollments: 187, completionRate: 72, rating: 4.7 },
    { id: "prog-3", name: "Sleep Improvement", enrollments: 156, completionRate: 65, rating: 4.6 },
    { id: "prog-4", name: "Anxiety Management", enrollments: 134, completionRate: 61, rating: 4.5 },
    { id: "prog-5", name: "Focus & Productivity", enrollments: 112, completionRate: 58, rating: 4.4 },
  ]

  return {
    dailyData,
    dayCompletionData,
    userSegments,
    topPrograms,
    overallStats: {
      totalEnrollments: 934,
      activeUsers: 623,
      completionRate: 67,
      averageRating: 4.6,
      averageDaysCompleted: 5.2,
    },
  }
}

export function ProgramAnalytics({ programId, className }: ProgramAnalyticsProps) {
  const [timeRange, setTimeRange] = useState("last-30-days")
  const [activeTab, setActiveTab] = useState("overview")

  // Get analytics data
  const analyticsData = generateSampleData(programId)

  return (
    <div className={className}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold">Program Analytics</h2>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
              <SelectItem value="year-to-date">Year to date</SelectItem>
              <SelectItem value="all-time">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-2 rounded-md">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{analyticsData.overallStats.totalEnrollments}</p>
                <p className="text-sm text-muted-foreground">Total Enrollments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-2 rounded-md">
                <Activity className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{analyticsData.overallStats.activeUsers}</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-amber-100 p-2 rounded-md">
                <Award className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{analyticsData.overallStats.completionRate}%</p>
                <p className="text-sm text-muted-foreground">Completion Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-2 rounded-md">
                <Calendar className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{analyticsData.overallStats.averageDaysCompleted}</p>
                <p className="text-sm text-muted-foreground">Avg. Days Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="overview" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            Overview
          </TabsTrigger>
          <TabsTrigger value="engagement" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            Engagement
          </TabsTrigger>
          <TabsTrigger value="completion" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            Completion Rates
          </TabsTrigger>
          <TabsTrigger value="users" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            User Progress
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Program Engagement Trends</CardTitle>
              <CardDescription>Daily enrollments and active users over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <svg className="w-full h-full" viewBox="0 0 600 300">
                  {/* X-axis */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                  {/* Y-axis */}
                  <line x1="50" y1="50" x2="50" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                  {/* X-axis labels */}
                  <text x="100" y="270" fontSize="12" fill="#64748b">
                    Apr 1
                  </text>
                  <text x="200" y="270" fontSize="12" fill="#64748b">
                    Apr 5
                  </text>
                  <text x="300" y="270" fontSize="12" fill="#64748b">
                    Apr 10
                  </text>
                  <text x="400" y="270" fontSize="12" fill="#64748b">
                    Apr 15
                  </text>
                  <text x="500" y="270" fontSize="12" fill="#64748b">
                    Apr 19
                  </text>

                  {/* Y-axis labels */}
                  <text x="40" y="250" fontSize="12" fill="#64748b" textAnchor="end">
                    0
                  </text>
                  <text x="40" y="200" fontSize="12" fill="#64748b" textAnchor="end">
                    25
                  </text>
                  <text x="40" y="150" fontSize="12" fill="#64748b" textAnchor="end">
                    50
                  </text>
                  <text x="40" y="100" fontSize="12" fill="#64748b" textAnchor="end">
                    75
                  </text>
                  <text x="40" y="50" fontSize="12" fill="#64748b" textAnchor="end">
                    100
                  </text>

                  {/* Grid lines */}
                  <line x1="50" y1="200" x2="550" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="50" y1="150" x2="550" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="50" y1="100" x2="550" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                  {/* Active Users Line */}
                  <path
                    d="M100,120 L150,110 L200,130 L250,100 L300,90 L350,110 L400,80 L450,100 L500,70"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />

                  {/* New Enrollments Line */}
                  <path
                    d="M100,220 L150,210 L200,230 L250,200 L300,220 L350,210 L400,190 L450,200 L500,180"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                  />

                  {/* Data points - Active Users */}
                  <circle cx="100" cy="120" r="4" fill="#3b82f6" />
                  <circle cx="150" cy="110" r="4" fill="#3b82f6" />
                  <circle cx="200" cy="130" r="4" fill="#3b82f6" />
                  <circle cx="250" cy="100" r="4" fill="#3b82f6" />
                  <circle cx="300" cy="90" r="4" fill="#3b82f6" />
                  <circle cx="350" cy="110" r="4" fill="#3b82f6" />
                  <circle cx="400" cy="80" r="4" fill="#3b82f6" />
                  <circle cx="450" cy="100" r="4" fill="#3b82f6" />
                  <circle cx="500" cy="70" r="4" fill="#3b82f6" />

                  {/* Data points - New Enrollments */}
                  <circle cx="100" cy="220" r="4" fill="#10b981" />
                  <circle cx="150" cy="210" r="4" fill="#10b981" />
                  <circle cx="200" cy="230" r="4" fill="#10b981" />
                  <circle cx="250" cy="200" r="4" fill="#10b981" />
                  <circle cx="300" cy="220" r="4" fill="#10b981" />
                  <circle cx="350" cy="210" r="4" fill="#10b981" />
                  <circle cx="400" cy="190" r="4" fill="#10b981" />
                  <circle cx="450" cy="200" r="4" fill="#10b981" />
                  <circle cx="500" cy="180" r="4" fill="#10b981" />

                  {/* Legend */}
                  <rect x="400" y="20" width="12" height="12" fill="#3b82f6" />
                  <text x="420" y="30" fontSize="12" fill="#64748b">
                    Active Users
                  </text>
                  <rect x="400" y="40" width="12" height="12" fill="#10b981" />
                  <text x="420" y="50" fontSize="12" fill="#64748b">
                    New Enrollments
                  </text>
                </svg>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Top Programs</CardTitle>
                <CardDescription>Programs with highest engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Program</TableHead>
                      <TableHead>Enrollments</TableHead>
                      <TableHead>Completion</TableHead>
                      <TableHead>Rating</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analyticsData.topPrograms.map((program) => (
                      <TableRow key={program.id}>
                        <TableCell className="font-medium">{program.name}</TableCell>
                        <TableCell>{program.enrollments}</TableCell>
                        <TableCell>{program.completionRate}%</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span className="mr-2">{program.rating}</span>
                            <div className="flex">
                              {Array(5)
                                .fill(0)
                                .map((_, i) => (
                                  <svg
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < Math.floor(program.rating) ? "text-yellow-400" : "text-gray-300"
                                    }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Segments</CardTitle>
                <CardDescription>Program engagement by user type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <svg className="w-full h-full" viewBox="0 0 400 220">
                    {/* Donut chart */}
                    <circle cx="120" cy="110" r="80" fill="#f1f5f9" />

                    {/* New Users segment - 35% */}
                    <path d="M120,110 L120,30 A80,80 0 0,1 189.3,146.4 Z" fill="#3b82f6" />

                    {/* Returning Users segment - 45% */}
                    <path d="M120,110 L189.3,146.4 A80,80 0 0,1 50.7,146.4 Z" fill="#10b981" />

                    {/* Premium Users segment - 20% */}
                    <path d="M120,110 L50.7,146.4 A80,80 0 0,1 120,30 Z" fill="#8b5cf6" />

                    {/* Center circle for donut effect */}
                    <circle cx="120" cy="110" r="40" fill="white" />

                    {/* Legend */}
                    <rect x="220" y="70" width="15" height="15" fill="#3b82f6" />
                    <text x="245" y="82" fontSize="14" fill="#64748b">
                      New Users (35%)
                    </text>

                    <rect x="220" y="100" width="15" height="15" fill="#10b981" />
                    <text x="245" y="112" fontSize="14" fill="#64748b">
                      Returning Users (45%)
                    </text>

                    <rect x="220" y="130" width="15" height="15" fill="#8b5cf6" />
                    <text x="245" y="142" fontSize="14" fill="#64748b">
                      Premium Users (20%)
                    </text>
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Engagement Metrics</CardTitle>
              <CardDescription>User activity and session data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <svg className="w-full h-full" viewBox="0 0 600 300">
                  {/* X-axis */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                  {/* Y-axis */}
                  <line x1="50" y1="50" x2="50" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                  {/* X-axis labels */}
                  <text x="100" y="270" fontSize="12" fill="#64748b">
                    Apr 1
                  </text>
                  <text x="200" y="270" fontSize="12" fill="#64748b">
                    Apr 5
                  </text>
                  <text x="300" y="270" fontSize="12" fill="#64748b">
                    Apr 10
                  </text>
                  <text x="400" y="270" fontSize="12" fill="#64748b">
                    Apr 15
                  </text>
                  <text x="500" y="270" fontSize="12" fill="#64748b">
                    Apr 19
                  </text>

                  {/* Y-axis labels */}
                  <text x="40" y="250" fontSize="12" fill="#64748b" textAnchor="end">
                    0
                  </text>
                  <text x="40" y="200" fontSize="12" fill="#64748b" textAnchor="end">
                    20
                  </text>
                  <text x="40" y="150" fontSize="12" fill="#64748b" textAnchor="end">
                    40
                  </text>
                  <text x="40" y="100" fontSize="12" fill="#64748b" textAnchor="end">
                    60
                  </text>
                  <text x="40" y="50" fontSize="12" fill="#64748b" textAnchor="end">
                    80
                  </text>

                  {/* Grid lines */}
                  <line x1="50" y1="200" x2="550" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="50" y1="150" x2="550" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="50" y1="100" x2="550" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                  {/* Session Duration bars */}
                  <rect x="80" y="150" width="20" height="100" fill="#3b82f6" />
                  <rect x="130" y="130" width="20" height="120" fill="#3b82f6" />
                  <rect x="180" y="120" width="20" height="130" fill="#3b82f6" />
                  <rect x="230" y="110" width="20" height="140" fill="#3b82f6" />
                  <rect x="280" y="100" width="20" height="150" fill="#3b82f6" />
                  <rect x="330" y="90" width="20" height="160" fill="#3b82f6" />
                  <rect x="380" y="110" width="20" height="140" fill="#3b82f6" />
                  <rect x="430" y="120" width="20" height="130" fill="#3b82f6" />
                  <rect x="480" y="130" width="20" height="120" fill="#3b82f6" />

                  {/* Engagement Rate line */}
                  <path
                    d="M90,180 L140,170 L190,160 L240,150 L290,140 L340,130 L390,150 L440,160 L490,170"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                  />

                  {/* Data points - Engagement Rate */}
                  <circle cx="90" cy="180" r="4" fill="#10b981" />
                  <circle cx="140" cy="170" r="4" fill="#10b981" />
                  <circle cx="190" cy="160" r="4" fill="#10b981" />
                  <circle cx="240" cy="150" r="4" fill="#10b981" />
                  <circle cx="290" cy="140" r="4" fill="#10b981" />
                  <circle cx="340" cy="130" r="4" fill="#10b981" />
                  <circle cx="390" cy="150" r="4" fill="#10b981" />
                  <circle cx="440" cy="160" r="4" fill="#10b981" />
                  <circle cx="490" cy="170" r="4" fill="#10b981" />

                  {/* Legend */}
                  <rect x="400" y="20" width="12" height="12" fill="#3b82f6" />
                  <text x="420" y="30" fontSize="12" fill="#64748b">
                    Session Duration (min)
                  </text>
                  <rect x="400" y="40" width="12" height="12" fill="#10b981" />
                  <text x="420" y="50" fontSize="12" fill="#64748b">
                    Engagement Rate (%)
                  </text>
                </svg>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Time of Day Analysis</CardTitle>
                <CardDescription>When users engage with programs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <svg className="w-full h-full" viewBox="0 0 500 220">
                    {/* X-axis */}
                    <line x1="50" y1="180" x2="450" y2="180" stroke="#e2e8f0" strokeWidth="1" />

                    {/* Y-axis */}
                    <line x1="50" y1="30" x2="50" y2="180" stroke="#e2e8f0" strokeWidth="1" />

                    {/* X-axis labels */}
                    <text x="50" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      12am
                    </text>
                    <text x="116" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      6am
                    </text>
                    <text x="183" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      12pm
                    </text>
                    <text x="250" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      6pm
                    </text>
                    <text x="316" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      12am
                    </text>
                    <text x="383" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      6am
                    </text>
                    <text x="450" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      12pm
                    </text>

                    {/* Area chart */}
                    <path
                      d="M50,170 C83,160 100,140 116,130 C133,120 150,80 183,70 C216,60 233,90 250,100 C266,110 283,120 316,130 C350,140 383,150 416,160 C450,170 450,180 450,180 L50,180 Z"
                      fill="#dbeafe"
                      fillOpacity="0.6"
                    />
                    <path
                      d="M50,170 C83,160 100,140 116,130 C133,120 150,80 183,70 C216,60 233,90 250,100 C266,110 283,120 316,130 C350,140 383,150 416,160 C450,170"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2"
                    />

                    {/* Peak markers */}
                    <circle cx="183" cy="70" r="4" fill="#3b82f6" stroke="white" strokeWidth="1" />
                    <text x="183" y="55" fontSize="10" fill="#64748b" textAnchor="middle">
                      Peak: 12pm
                    </text>
                  </svg>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Device Usage</CardTitle>
                <CardDescription>Program engagement by device type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <svg className="w-full h-full" viewBox="0 0 500 220">
                    {/* Horizontal bars */}
                    <text x="50" y="50" fontSize="12" fill="#64748b">
                      Mobile
                    </text>
                    <rect x="120" y="35" width="280" height="20" fill="#dbeafe" />
                    <rect x="120" y="35" width="196" height="20" fill="#3b82f6" />

                    <text x="50" y="90" fontSize="12" fill="#64748b">
                      Tablet
                    </text>
                    <rect x="120" y="75" width="200" height="20" fill="#dbeafe" />
                    <rect x="120" y="75" width="60" height="20" fill="#3b82f6" />

                    <text x="50" y="130" fontSize="12" fill="#64748b">
                      Desktop
                    </text>
                    <rect x="120" y="115" width="150" height="20" fill="#dbeafe" />
                    <rect x="120" y="115" width="45" height="20" fill="#3b82f6" />

                    {/* Percentages */}
                    <text x="325" y="50" fontSize="12" fill="#64748b">
                      70%
                    </text>
                    <text x="190" y="90" fontSize="12" fill="#64748b">
                      30%
                    </text>
                    <text x="175" y="130" fontSize="12" fill="#64748b">
                      15%
                    </text>

                    {/* Legend */}
                    <rect x="120" y="170" width="12" height="12" fill="#3b82f6" />
                    <text x="140" y="180" fontSize="12" fill="#64748b">
                      Usage
                    </text>
                    <rect x="200" y="170" width="12" height="12" fill="#dbeafe" />
                    <text x="220" y="180" fontSize="12" fill="#64748b">
                      Total Users
                    </text>
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="completion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Program Completion Funnel</CardTitle>
              <CardDescription>User progression through program days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <svg className="w-full h-full" viewBox="0 0 600 300">
                  {/* Funnel */}
                  <path d="M100,50 L500,50 L450,100 L150,100 Z" fill="#3b82f6" />
                  <path d="M150,110 L450,110 L400,160 L200,160 Z" fill="#60a5fa" />
                  <path d="M200,170 L400,170 L350,220 L250,220 Z" fill="#93c5fd" />
                  <path d="M250,230 L350,230 L325,280 L275,280 Z" fill="#bfdbfe" />

                  {/* Labels */}
                  <text x="300" y="80" fontSize="14" fill="white" textAnchor="middle">
                    Day 1: 100% (934 users)
                  </text>
                  <text x="300" y="140" fontSize="14" fill="white" textAnchor="middle">
                    Day 3: 85% (794 users)
                  </text>
                  <text x="300" y="200" fontSize="14" fill="white" textAnchor="middle">
                    Day 5: 67% (626 users)
                  </text>
                  <text x="300" y="260" fontSize="14" fill="white" textAnchor="middle">
                    Day 7: 42% (392 users)
                  </text>
                </svg>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Day-by-Day Completion Rates</CardTitle>
                <CardDescription>Completion rates for each day of programs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.dayCompletionData.map((day) => (
                    <div key={day.day} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Day {day.day}</span>
                        <span className="font-medium">{day.completionRate}%</span>
                      </div>
                      <Progress value={day.completionRate} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Avg. Rating: {day.averageRating}/5</span>
                        <span>Avg. Duration: {day.averageDuration} min</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Completion by Program Category</CardTitle>
                <CardDescription>How different program types perform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <svg className="w-full h-full" viewBox="0 0 500 220">
                    {/* X-axis */}
                    <line x1="50" y1="180" x2="450" y2="180" stroke="#e2e8f0" strokeWidth="1" />

                    {/* Y-axis */}
                    <line x1="50" y1="30" x2="50" y2="180" stroke="#e2e8f0" strokeWidth="1" />

                    {/* Y-axis labels */}
                    <text x="40" y="180" fontSize="10" fill="#64748b" textAnchor="end">
                      0%
                    </text>
                    <text x="40" y="140" fontSize="10" fill="#64748b" textAnchor="end">
                      25%
                    </text>
                    <text x="40" y="100" fontSize="10" fill="#64748b" textAnchor="end">
                      50%
                    </text>
                    <text x="40" y="60" fontSize="10" fill="#64748b" textAnchor="end">
                      75%
                    </text>

                    {/* Bars */}
                    <rect x="80" y="100" width="40" height="80" fill="#3b82f6" />
                    <text x="100" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      Mindfulness
                    </text>

                    <rect x="160" y="70" width="40" height="110" fill="#3b82f6" />
                    <text x="180" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      Stress Relief
                    </text>

                    <rect x="240" y="110" width="40" height="70" fill="#3b82f6" />
                    <text x="260" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      Sleep
                    </text>

                    <rect x="320" y="120" width="40" height="60" fill="#3b82f6" />
                    <text x="340" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      Anxiety
                    </text>

                    <rect x="400" y="90" width="40" height="90" fill="#3b82f6" />
                    <text x="420" y="200" fontSize="10" fill="#64748b" textAnchor="middle">
                      Focus
                    </text>

                    {/* Percentages */}
                    <text x="100" y="95" fontSize="10" fill="white" textAnchor="middle">
                      50%
                    </text>
                    <text x="180" y="65" fontSize="10" fill="white" textAnchor="middle">
                      68%
                    </text>
                    <text x="260" y="105" fontSize="10" fill="white" textAnchor="middle">
                      45%
                    </text>
                    <text x="340" y="115" fontSize="10" fill="white" textAnchor="middle">
                      40%
                    </text>
                    <text x="420" y="85" fontSize="10" fill="white" textAnchor="middle">
                      55%
                    </text>
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Progress Distribution</CardTitle>
              <CardDescription>Where users are in their program journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <svg className="w-full h-full" viewBox="0 0 600 300">
                  {/* X-axis */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                  {/* Y-axis */}
                  <line x1="50" y1="50" x2="50" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                  {/* X-axis labels */}
                  <text x="100" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 1
                  </text>
                  <text x="175" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 2
                  </text>
                  <text x="250" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 3
                  </text>
                  <text x="325" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 4
                  </text>
                  <text x="400" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 5
                  </text>
                  <text x="475" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 6
                  </text>
                  <text x="550" y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                    Day 7
                  </text>

                  {/* Y-axis labels */}
                  <text x="40" y="250" fontSize="12" fill="#64748b" textAnchor="end">
                    0
                  </text>
                  <text x="40" y="200" fontSize="12" fill="#64748b" textAnchor="end">
                    100
                  </text>
                  <text x="40" y="150" fontSize="12" fill="#64748b" textAnchor="end">
                    200
                  </text>
                  <text x="40" y="100" fontSize="12" fill="#64748b" textAnchor="end">
                    300
                  </text>
                  <text x="40" y="50" fontSize="12" fill="#64748b" textAnchor="end">
                    400
                  </text>

                  {/* Bars */}
                  <rect x="75" y="100" width="50" height="150" fill="#3b82f6" />
                  <rect x="150" y="130" width="50" height="120" fill="#3b82f6" />
                  <rect x="225" y="160" width="50" height="90" fill="#3b82f6" />
                  <rect x="300" y="180" width="50" height="70" fill="#3b82f6" />
                  <rect x="375" y="200" width="50" height="50" fill="#3b82f6" />
                  <rect x="450" y="220" width="50" height="30" fill="#3b82f6" />
                  <rect x="525" y="230" width="50" height="20" fill="#3b82f6" />

                  {/* User counts */}
                  <text x="100" y="90" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    350
                  </text>
                  <text x="175" y="120" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    280
                  </text>
                  <text x="250" y="150" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    210
                  </text>
                  <text x="325" y="170" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    165
                  </text>
                  <text x="400" y="190" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    120
                  </text>
                  <text x="475" y="210" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    70
                  </text>
                  <text x="550" y="220" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    45
                  </text>
                </svg>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>User Retention</CardTitle>
                <CardDescription>How many users return to continue programs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">Day 1 to Day 2</p>
                      <p className="text-xs text-muted-foreground">Users who continued after first day</p>
                    </div>
                    <Badge className="bg-green-500">80%</Badge>
                  </div>
                  <Progress value={80} className="h-2" />

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">Day 3 to Day 4</p>
                      <p className="text-xs text-muted-foreground">Users who continued mid-program</p>
                    </div>
                    <Badge className="bg-blue-500">78%</Badge>
                  </div>
                  <Progress value={78} className="h-2" />

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">Day 6 to Day 7</p>
                      <p className="text-xs text-muted-foreground">Users who completed the full program</p>
                    </div>
                    <Badge className="bg-purple-500">64%</Badge>
                  </div>
                  <Progress value={64} className="h-2" />

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">Program Restart Rate</p>
                      <p className="text-xs text-muted-foreground">Users who start another program</p>
                    </div>
                    <Badge className="bg-amber-500">42%</Badge>
                  </div>
                  <Progress value={42} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Feedback Analysis</CardTitle>
                <CardDescription>Sentiment analysis from user reviews</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Positive</span>
                    </div>
                    <span className="font-medium">76%</span>
                  </div>
                  <Progress value={76} className="h-2 bg-slate-100">
                    <div className="h-full bg-green-500" style={{ width: "76%" }}></div>
                  </Progress>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Neutral</span>
                    </div>
                    <span className="font-medium">18%</span>
                  </div>
                  <Progress value={18} className="h-2 bg-slate-100">
                    <div className="h-full bg-amber-500" style={{ width: "18%" }}></div>
                  </Progress>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                      <span className="text-sm">Negative</span>
                    </div>
                    <span className="font-medium">6%</span>
                  </div>
                  <Progress value={6} className="h-2 bg-slate-100">
                    <div className="h-full bg-red-500" style={{ width: "6%" }}></div>
                  </Progress>

                  <div className="mt-4 p-3 bg-slate-50 rounded-md border">
                    <p className="text-sm font-medium">Top Positive Keywords</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Relaxing
                      </Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Helpful
                      </Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Calming
                      </Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Effective
                      </Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Soothing
                      </Badge>
                    </div>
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
