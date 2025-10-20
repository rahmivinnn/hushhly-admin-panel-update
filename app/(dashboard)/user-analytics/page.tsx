"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pause } from "lucide-react"

export default function UserAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("this-year")
  const [activeTab, setActiveTab] = useState("engagement")

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar title="User Analytics" searchPlaceholder="Search analytics..." />
      <div className="flex-1 p-6 pt-4 bg-slate-50">
        <div className="space-y-2 mb-6">
          <h1 className="text-3xl font-bold">User Analytics</h1>
          <p className="text-muted-foreground">Track user engagement, retention, and revenue metrics</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <Button variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
            <Pause className="mr-2 h-4 w-4" /> Pause Updates
          </Button>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
              <SelectItem value="all-time">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="engagement" className="space-y-4" onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <TabsTrigger
              value="engagement"
              className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M21 21H4.6C4.03995 21 3.75992 21 3.54601 20.891C3.35785 20.7951 3.20487 20.6422 3.10899 20.454C3 20.2401 3 19.9601 3 19.4V3M21 7L15.5657 12.4343C15.3677 12.6323 15.2687 12.7313 15.1545 12.7684C15.0541 12.8011 14.9459 12.8011 14.8455 12.7684C14.7313 12.7313 14.6323 12.6323 14.4343 12.4343L12.5657 10.5657C12.3677 10.3677 12.2687 10.2687 12.1545 10.2316C12.0541 10.1989 11.9459 10.1989 11.8455 10.2316C11.7313 10.2687 11.6323 10.3677 11.4343 10.5657L7 15M21 7H17M21 7V11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Engagement
            </TabsTrigger>
            <TabsTrigger value="retention" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M17 18C17 16.3431 14.7614 15 12 15C9.23858 15 7 16.3431 7 18M21 18C21 18.5523 20.5523 19 20 19H4C3.44772 19 3 18.5523 3 18M21 18C21 17.4477 20.5523 17 20 17H4C3.44772 17 3 17.4477 3 18M12 12C9.79086 12 8 10.2091 8 8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8C16 10.2091 14.2091 12 12 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Retention
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 6V18M9 9.5V8.5M9 12.5V11.5M9 15.5V14.5M15 9.5V8.5M15 12.5V11.5M15 15.5V14.5M7.2 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.0799 4 7.2V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.0799 20 7.2 20Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Revenue
            </TabsTrigger>
            <TabsTrigger
              value="demographics"
              className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Demographics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="engagement" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>User Engagement Trends</CardTitle>
                  <CardDescription>Daily and weekly active users over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <svg className="w-full h-full" viewBox="0 0 600 300">
                      {/* Legend */}
                      <rect x="50" y="20" width="15" height="15" fill="#3b82f6" />
                      <text x="75" y="32" fontSize="12" fill="#64748b">
                        Daily Active Users
                      </text>
                      <rect x="200" y="20" width="15" height="15" fill="#93c5fd" />
                      <text x="225" y="32" fontSize="12" fill="#64748b">
                        Weekly Active Users
                      </text>

                      {/* X-axis */}
                      <line x1="50" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* Y-axis */}
                      <line x1="50" y1="50" x2="50" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* Y-axis labels */}
                      <text x="30" y="250" fontSize="12" fill="#64748b">
                        0
                      </text>
                      <text x="30" y="210" fontSize="12" fill="#64748b">
                        1k
                      </text>
                      <text x="30" y="170" fontSize="12" fill="#64748b">
                        3k
                      </text>
                      <text x="30" y="130" fontSize="12" fill="#64748b">
                        5k
                      </text>
                      <text x="30" y="90" fontSize="12" fill="#64748b">
                        7k
                      </text>
                      <text x="30" y="50" fontSize="12" fill="#64748b">
                        9k
                      </text>

                      {/* Grid lines */}
                      <line x1="50" y1="210" x2="550" y2="210" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="170" x2="550" y2="170" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="130" x2="550" y2="130" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="90" x2="550" y2="90" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                      {/* Daily Active Users - Bar Chart */}
                      <rect x="100" y="220" width="20" height="30" fill="#3b82f6" />
                      <rect x="150" y="190" width="20" height="60" fill="#3b82f6" />
                      <rect x="200" y="160" width="20" height="90" fill="#3b82f6" />
                      <rect x="250" y="180" width="20" height="70" fill="#3b82f6" />
                      <rect x="300" y="200" width="20" height="50" fill="#3b82f6" />
                      <rect x="350" y="170" width="20" height="80" fill="#3b82f6" />

                      {/* Weekly Active Users - Bar Chart */}
                      <rect x="125" y="170" width="20" height="80" fill="#93c5fd" />
                      <rect x="175" y="150" width="20" height="100" fill="#93c5fd" />
                      <rect x="225" y="100" width="20" height="150" fill="#93c5fd" />
                      <rect x="275" y="130" width="20" height="120" fill="#93c5fd" />
                      <rect x="325" y="140" width="20" height="110" fill="#93c5fd" />
                      <rect x="375" y="120" width="20" height="130" fill="#93c5fd" />
                    </svg>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>User Activity by Time of Day</CardTitle>
                  <CardDescription>When users are most active</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <svg className="w-full h-full" viewBox="0 0 600 300">
                      {/* X-axis */}
                      <line x1="50" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* Y-axis */}
                      <line x1="50" y1="50" x2="50" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* X-axis labels */}
                      <text x="50" y="270" fontSize="12" fill="#64748b">
                        12am
                      </text>
                      <text x="133" y="270" fontSize="12" fill="#64748b">
                        4am
                      </text>
                      <text x="216" y="270" fontSize="12" fill="#64748b">
                        8am
                      </text>
                      <text x="299" y="270" fontSize="12" fill="#64748b">
                        12pm
                      </text>
                      <text x="382" y="270" fontSize="12" fill="#64748b">
                        4pm
                      </text>
                      <text x="465" y="270" fontSize="12" fill="#64748b">
                        8pm
                      </text>
                      <text x="548" y="270" fontSize="12" fill="#64748b">
                        12am
                      </text>

                      {/* Y-axis labels */}
                      <text x="30" y="250" fontSize="12" fill="#64748b">
                        0
                      </text>
                      <text x="30" y="200" fontSize="12" fill="#64748b">
                        500
                      </text>
                      <text x="30" y="150" fontSize="12" fill="#64748b">
                        1000
                      </text>
                      <text x="30" y="100" fontSize="12" fill="#64748b">
                        1500
                      </text>
                      <text x="30" y="50" fontSize="12" fill="#64748b">
                        2000
                      </text>

                      {/* Grid lines */}
                      <line x1="50" y1="200" x2="550" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="150" x2="550" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="100" x2="550" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                      {/* Line chart */}
                      <path
                        d="M50,240 L91,235 L133,230 L174,210 L216,170 L257,130 L299,150 L340,170 L382,150 L423,170 L465,200 L506,220 L548,235"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="3"
                      />

                      {/* Data points */}
                      <circle cx="50" cy="240" r="4" fill="#3b82f6" />
                      <circle cx="91" cy="235" r="4" fill="#3b82f6" />
                      <circle cx="133" cy="230" r="4" fill="#3b82f6" />
                      <circle cx="174" cy="210" r="4" fill="#3b82f6" />
                      <circle cx="216" cy="170" r="4" fill="#3b82f6" />
                      <circle cx="257" cy="130" r="4" fill="#3b82f6" />
                      <circle cx="299" cy="150" r="4" fill="#3b82f6" />
                      <circle cx="340" cy="170" r="4" fill="#3b82f6" />
                      <circle cx="382" cy="150" r="4" fill="#3b82f6" />
                      <circle cx="423" cy="170" r="4" fill="#3b82f6" />
                      <circle cx="465" cy="200" r="4" fill="#3b82f6" />
                      <circle cx="506" cy="220" r="4" fill="#3b82f6" />
                      <circle cx="548" cy="235" r="4" fill="#3b82f6" />

                      {/* Area under the curve */}
                      <path
                        d="M50,240 L91,235 L133,230 L174,210 L216,170 L257,130 L299,150 L340,170 L382,150 L423,170 L465,200 L506,220 L548,235 L548,250 L50,250 Z"
                        fill="#dbeafe"
                        fillOpacity="0.5"
                      />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="retention" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>User Retention</CardTitle>
                <CardDescription>How many users return to the app over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <svg className="w-full h-full" viewBox="0 0 600 400">
                    {/* Cohort retention heatmap */}
                    <text x="50" y="30" fontSize="14" fontWeight="bold" fill="#334155">
                      Cohort Retention Analysis
                    </text>

                    {/* Column headers */}
                    <text x="150" y="60" fontSize="12" fill="#64748b">
                      Week 1
                    </text>
                    <text x="200" y="60" fontSize="12" fill="#64748b">
                      Week 2
                    </text>
                    <text x="250" y="60" fontSize="12" fill="#64748b">
                      Week 3
                    </text>
                    <text x="300" y="60" fontSize="12" fill="#64748b">
                      Week 4
                    </text>
                    <text x="350" y="60" fontSize="12" fill="#64748b">
                      Week 5
                    </text>
                    <text x="400" y="60" fontSize="12" fill="#64748b">
                      Week 6
                    </text>
                    <text x="450" y="60" fontSize="12" fill="#64748b">
                      Week 7
                    </text>
                    <text x="500" y="60" fontSize="12" fill="#64748b">
                      Week 8
                    </text>

                    {/* Row headers */}
                    <text x="50" y="100" fontSize="12" fill="#64748b">
                      Jan 2025
                    </text>
                    <text x="50" y="150" fontSize="12" fill="#64748b">
                      Feb 2025
                    </text>
                    <text x="50" y="200" fontSize="12" fill="#64748b">
                      Mar 2025
                    </text>
                    <text x="50" y="250" fontSize="12" fill="#64748b">
                      Apr 2025
                    </text>

                    {/* Heatmap cells - Row 1 */}
                    <rect x="150" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="1.0" />
                    <rect x="200" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.8" />
                    <rect x="250" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.7" />
                    <rect x="300" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.6" />
                    <rect x="350" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.5" />
                    <rect x="400" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.4" />
                    <rect x="450" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.3" />
                    <rect x="500" y="80" width="40" height="30" fill="#3b82f6" fillOpacity="0.3" />

                    {/* Heatmap cells - Row 2 */}
                    <rect x="150" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="1.0" />
                    <rect x="200" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.9" />
                    <rect x="250" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.8" />
                    <rect x="300" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.7" />
                    <rect x="350" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.6" />
                    <rect x="400" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.5" />
                    <rect x="450" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.4" />
                    <rect x="500" y="130" width="40" height="30" fill="#3b82f6" fillOpacity="0.3" />

                    {/* Heatmap cells - Row 3 */}
                    <rect x="150" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="1.0" />
                    <rect x="200" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="0.8" />
                    <rect x="250" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="0.7" />
                    <rect x="300" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="0.6" />
                    <rect x="350" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="0.5" />
                    <rect x="400" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="0.4" />
                    <rect x="450" y="180" width="40" height="30" fill="#3b82f6" fillOpacity="0.3" />

                    {/* Heatmap cells - Row 4 */}
                    <rect x="150" y="230" width="40" height="30" fill="#3b82f6" fillOpacity="1.0" />
                    <rect x="200" y="230" width="40" height="30" fill="#3b82f6" fillOpacity="0.9" />
                    <rect x="250" y="230" width="40" height="30" fill="#3b82f6" fillOpacity="0.8" />

                    {/* Cell values - Row 1 */}
                    <text x="170" y="100" fontSize="12" fill="white" textAnchor="middle">
                      100%
                    </text>
                    <text x="220" y="100" fontSize="12" fill="white" textAnchor="middle">
                      78%
                    </text>
                    <text x="270" y="100" fontSize="12" fill="white" textAnchor="middle">
                      65%
                    </text>
                    <text x="320" y="100" fontSize="12" fill="white" textAnchor="middle">
                      58%
                    </text>
                    <text x="370" y="100" fontSize="12" fill="white" textAnchor="middle">
                      52%
                    </text>
                    <text x="420" y="100" fontSize="12" fill="white" textAnchor="middle">
                      45%
                    </text>
                    <text x="470" y="100" fontSize="12" fill="black" textAnchor="middle">
                      38%
                    </text>
                    <text x="520" y="100" fontSize="12" fill="black" textAnchor="middle">
                      35%
                    </text>

                    {/* Cell values - Row 2 */}
                    <text x="170" y="150" fontSize="12" fill="white" textAnchor="middle">
                      100%
                    </text>
                    <text x="220" y="150" fontSize="12" fill="white" textAnchor="middle">
                      82%
                    </text>
                    <text x="270" y="150" fontSize="12" fill="white" textAnchor="middle">
                      75%
                    </text>
                    <text x="320" y="150" fontSize="12" fill="white" textAnchor="middle">
                      68%
                    </text>
                    <text x="370" y="150" fontSize="12" fill="white" textAnchor="middle">
                      60%
                    </text>
                    <text x="420" y="150" fontSize="12" fill="white" textAnchor="middle">
                      52%
                    </text>
                    <text x="470" y="150" fontSize="12" fill="black" textAnchor="middle">
                      45%
                    </text>
                    <text x="520" y="150" fontSize="12" fill="black" textAnchor="middle">
                      38%
                    </text>

                    {/* Cell values - Row 3 */}
                    <text x="170" y="200" fontSize="12" fill="white" textAnchor="middle">
                      100%
                    </text>
                    <text x="220" y="200" fontSize="12" fill="white" textAnchor="middle">
                      79%
                    </text>
                    <text x="270" y="200" fontSize="12" fill="white" textAnchor="middle">
                      68%
                    </text>
                    <text x="320" y="200" fontSize="12" fill="white" textAnchor="middle">
                      60%
                    </text>
                    <text x="370" y="200" fontSize="12" fill="white" textAnchor="middle">
                      53%
                    </text>
                    <text x="420" y="200" fontSize="12" fill="black" textAnchor="middle">
                      46%
                    </text>
                    <text x="470" y="200" fontSize="12" fill="black" textAnchor="middle">
                      40%
                    </text>

                    {/* Cell values - Row 4 */}
                    <text x="170" y="250" fontSize="12" fill="white" textAnchor="middle">
                      100%
                    </text>
                    <text x="220" y="250" fontSize="12" fill="white" textAnchor="middle">
                      85%
                    </text>
                    <text x="270" y="250" fontSize="12" fill="white" textAnchor="middle">
                      76%
                    </text>

                    {/* Legend */}
                    <text x="50" y="320" fontSize="12" fill="#64748b">
                      Retention Rate:
                    </text>
                    <rect x="150" y="310" width="20" height="20" fill="#3b82f6" fillOpacity="1.0" />
                    <text x="175" y="325" fontSize="12" fill="#64748b">
                      100%
                    </text>
                    <rect x="220" y="310" width="20" height="20" fill="#3b82f6" fillOpacity="0.8" />
                    <text x="245" y="325" fontSize="12" fill="#64748b">
                      80%
                    </text>
                    <rect x="290" y="310" width="20" height="20" fill="#3b82f6" fillOpacity="0.6" />
                    <text x="315" y="325" fontSize="12" fill="#64748b">
                      60%
                    </text>
                    <rect x="360" y="310" width="20" height="20" fill="#3b82f6" fillOpacity="0.4" />
                    <text x="385" y="325" fontSize="12" fill="#64748b">
                      40%
                    </text>
                    <rect x="430" y="310" width="20" height="20" fill="#3b82f6" fillOpacity="0.2" />
                    <text x="455" y="325" fontSize="12" fill="#64748b">
                      20%
                    </text>
                  </svg>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue by Subscription Type</CardTitle>
                  <CardDescription>Monthly vs. Yearly vs. Lifetime</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <svg className="w-full h-full" viewBox="0 0 600 300">
                      {/* Pie chart - showing empty state */}
                      <circle cx="300" cy="150" r="100" fill="#e2e8f0" />
                      <text x="300" y="150" fontSize="14" textAnchor="middle" fill="#64748b">
                        No Revenue Data
                      </text>

                      {/* Legend */}
                      <rect x="450" y="100" width="15" height="15" fill="#e2e8f0" />
                      <text x="475" y="112" fontSize="12" fill="#64748b">
                        No data (0%)
                      </text>
                    </svg>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue Trend</CardTitle>
                  <CardDescription>Revenue growth over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <svg className="w-full h-full" viewBox="0 0 600 300">
                      {/* X-axis */}
                      <line x1="50" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* Y-axis */}
                      <line x1="50" y1="50" x2="50" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* X-axis labels */}
                      <text x="83" y="270" fontSize="12" fill="#64748b">
                        Nov
                      </text>
                      <text x="166" y="270" fontSize="12" fill="#64748b">
                        Dec
                      </text>
                      <text x="249" y="270" fontSize="12" fill="#64748b">
                        Jan
                      </text>
                      <text x="332" y="270" fontSize="12" fill="#64748b">
                        Feb
                      </text>
                      <text x="415" y="270" fontSize="12" fill="#64748b">
                        Mar
                      </text>
                      <text x="498" y="270" fontSize="12" fill="#64748b">
                        Apr
                      </text>

                      {/* Y-axis labels */}
                      <text x="30" y="250" fontSize="12" fill="#64748b">
                        $0
                      </text>
                      <text x="30" y="200" fontSize="12" fill="#64748b">
                        $2K
                      </text>
                      <text x="30" y="150" fontSize="12" fill="#64748b">
                        $4K
                      </text>
                      <text x="30" y="100" fontSize="12" fill="#64748b">
                        $6K
                      </text>
                      <text x="30" y="50" fontSize="12" fill="#64748b">
                        $8K
                      </text>

                      {/* Grid lines */}
                      <line x1="50" y1="200" x2="550" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="150" x2="550" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="100" x2="550" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                      {/* Bar chart - all zeros */}
                      <rect x="70" y="250" width="30" height="0" fill="#3b82f6" />
                      <rect x="153" y="250" width="30" height="0" fill="#3b82f6" />
                      <rect x="236" y="250" width="30" height="0" fill="#3b82f6" />
                      <rect x="319" y="250" width="30" height="0" fill="#3b82f6" />
                      <rect x="402" y="250" width="30" height="0" fill="#3b82f6" />
                      <rect x="485" y="250" width="30" height="0" fill="#3b82f6" />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="demographics" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Age Distribution</CardTitle>
                  <CardDescription>User age demographics</CardDescription>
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
                        18-24
                      </text>
                      <text x="183" y="270" fontSize="12" fill="#64748b">
                        25-34
                      </text>
                      <text x="266" y="270" fontSize="12" fill="#64748b">
                        35-44
                      </text>
                      <text x="349" y="270" fontSize="12" fill="#64748b">
                        45-54
                      </text>
                      <text x="432" y="270" fontSize="12" fill="#64748b">
                        55-64
                      </text>
                      <text x="515" y="270" fontSize="12" fill="#64748b">
                        65+
                      </text>

                      {/* Y-axis labels */}
                      <text x="30" y="250" fontSize="12" fill="#64748b">
                        0%
                      </text>
                      <text x="30" y="200" fontSize="12" fill="#64748b">
                        10%
                      </text>
                      <text x="30" y="150" fontSize="12" fill="#64748b">
                        20%
                      </text>
                      <text x="30" y="100" fontSize="12" fill="#64748b">
                        30%
                      </text>
                      <text x="30" y="50" fontSize="12" fill="#64748b">
                        40%
                      </text>

                      {/* Grid lines */}
                      <line x1="50" y1="200" x2="550" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="150" x2="550" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="100" x2="550" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="50" y1="50" x2="550" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                      {/* Bar chart */}
                      <rect x="85" y="170" width="30" height="80" fill="#3b82f6" />
                      <rect x="168" y="100" width="30" height="150" fill="#3b82f6" />
                      <rect x="251" y="70" width="30" height="180" fill="#3b82f6" />
                      <rect x="334" y="120" width="30" height="130" fill="#3b82f6" />
                      <rect x="417" y="170" width="30" height="80" fill="#3b82f6" />
                      <rect x="500" y="200" width="30" height="50" fill="#3b82f6" />
                    </svg>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Geographic Distribution</CardTitle>
                  <CardDescription>Top countries by user count</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <svg className="w-full h-full" viewBox="0 0 600 300">
                      {/* X-axis */}
                      <line x1="150" y1="250" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" />

                      {/* Y-axis labels */}
                      <text x="50" y="250" fontSize="12" fill="#64748b" textAnchor="end">
                        United States
                      </text>
                      <text x="50" y="210" fontSize="12" fill="#64748b" textAnchor="end">
                        United Kingdom
                      </text>
                      <text x="50" y="170" fontSize="12" fill="#64748b" textAnchor="end">
                        Canada
                      </text>
                      <text x="50" y="130" fontSize="12" fill="#64748b" textAnchor="end">
                        Australia
                      </text>
                      <text x="50" y="90" fontSize="12" fill="#64748b" textAnchor="end">
                        Germany
                      </text>
                      <text x="50" y="50" fontSize="12" fill="#64748b" textAnchor="end">
                        France
                      </text>

                      {/* X-axis labels */}
                      <text x="150" y="270" fontSize="12" fill="#64748b">
                        0%
                      </text>
                      <text x="250" y="270" fontSize="12" fill="#64748b">
                        10%
                      </text>
                      <text x="350" y="270" fontSize="12" fill="#64748b">
                        20%
                      </text>
                      <text x="450" y="270" fontSize="12" fill="#64748b">
                        30%
                      </text>
                      <text x="550" y="270" fontSize="12" fill="#64748b">
                        40%
                      </text>

                      {/* Grid lines */}
                      <line x1="150" y1="50" x2="150" y2="250" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="250" y1="50" x2="250" y2="250" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="350" y1="50" x2="350" y2="250" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="450" y1="50" x2="450" y2="250" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />
                      <line x1="550" y1="50" x2="550" y2="250" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" />

                      {/* Horizontal bars */}
                      <rect x="150" y="235" width="350" height="20" fill="#3b82f6" />
                      <rect x="150" y="195" width="200" height="20" fill="#3b82f6" />
                      <rect x="150" y="155" width="150" height="20" fill="#3b82f6" />
                      <rect x="150" y="115" width="100" height="20" fill="#3b82f6" />
                      <rect x="150" y="75" width="80" height="20" fill="#3b82f6" />
                      <rect x="150" y="35" width="50" height="20" fill="#3b82f6" />

                      {/* Percentage labels */}
                      <text x="510" y="250" fontSize="12" fill="white" textAnchor="middle">
                        35%
                      </text>
                      <text x="360" y="210" fontSize="12" fill="white" textAnchor="middle">
                        20%
                      </text>
                      <text x="235" y="170" fontSize="12" fill="white" textAnchor="middle">
                        15%
                      </text>
                      <text x="210" y="130" fontSize="12" fill="white" textAnchor="middle">
                        10%
                      </text>
                      <text x="200" y="90" fontSize="12" fill="white" textAnchor="middle">
                        8%
                      </text>
                      <text x="180" y="50" fontSize="12" fill="white" textAnchor="middle">
                        5%
                      </text>
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
