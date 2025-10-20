"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Award, Calendar, TrendingUp, Users } from "lucide-react"

interface ProgramDetailAnalyticsProps {
  program: any
  className?: string
}

export function ProgramDetailAnalytics({ program, className }: ProgramDetailAnalyticsProps) {
  // Generate sample data for this specific program
  const completionRate = Math.floor(Math.random() * 30) + 40 // 40-70%
  const totalEnrollments = Math.floor(Math.random() * 200) + 100 // 100-300
  const activeUsers = Math.floor(totalEnrollments * (Math.random() * 0.3 + 0.5)) // 50-80% of enrollments
  const averageRating = (Math.random() * 1 + 4).toFixed(1) // 4.0-5.0

  // Generate day-by-day completion data
  const dayCompletionData = program.meditations.map((meditation: any, index: number) => {
    const day = index + 1
    const dropoffFactor = day / 10 // Higher days have more dropoff
    return {
      day,
      title: meditation.title,
      completionRate: Math.round(100 - day * 8 - Math.random() * 5 * dropoffFactor),
      averageRating: (5 - day * 0.1 - Math.random() * 0.3 * dropoffFactor).toFixed(1),
      averageDuration: meditation.duration - Math.floor(Math.random() * 2),
      totalListens: Math.floor(totalEnrollments * (1 - day * 0.1)),
    }
  })

  return (
    <div className={className}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-2 rounded-md">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{totalEnrollments}</p>
                <p className="text-sm text-muted-foreground">Total Enrollments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-2 rounded-md">
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{activeUsers}</p>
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
                <p className="text-3xl font-bold">{completionRate}%</p>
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
                <p className="text-3xl font-bold">{averageRating}</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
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
                  Day 1-2: 100% ({totalEnrollments} users)
                </text>
                <text x="300" y="140" fontSize="14" fill="white" textAnchor="middle">
                  Day 3-4: {Math.round(((totalEnrollments * 0.85) / totalEnrollments) * 100)}% (
                  {Math.round(totalEnrollments * 0.85)} users)
                </text>
                <text x="300" y="200" fontSize="14" fill="white" textAnchor="middle">
                  Day 5-6: {Math.round(((totalEnrollments * 0.65) / totalEnrollments) * 100)}% (
                  {Math.round(totalEnrollments * 0.65)} users)
                </text>
                <text x="300" y="260" fontSize="14" fill="white" textAnchor="middle">
                  Day 7: {completionRate}% ({Math.round((totalEnrollments * completionRate) / 100)} users)
                </text>
              </svg>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Day-by-Day Analytics</CardTitle>
            <CardDescription>Performance metrics for each day of the program</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Day</TableHead>
                  <TableHead>Meditation</TableHead>
                  <TableHead>Completion Rate</TableHead>
                  <TableHead>Avg. Rating</TableHead>
                  <TableHead>Avg. Duration</TableHead>
                  <TableHead>Total Listens</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dayCompletionData.map((day) => (
                  <TableRow key={day.day}>
                    <TableCell className="font-medium">Day {day.day}</TableCell>
                    <TableCell>{day.title}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={day.completionRate} className="w-24 h-2" />
                        <span>{day.completionRate}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <span className="mr-1">{day.averageRating}</span>
                        <div className="flex">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <svg
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.floor(Number.parseFloat(day.averageRating))
                                    ? "text-yellow-400"
                                    : "text-gray-300"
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
                    <TableCell>{day.averageDuration} min</TableCell>
                    <TableCell>{day.totalListens}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>User Engagement by Time of Day</CardTitle>
              <CardDescription>When users engage with this program</CardDescription>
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
              <CardTitle>User Feedback</CardTitle>
              <CardDescription>Sentiment analysis from program reviews</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm">Positive</span>
                  </div>
                  <span className="font-medium">82%</span>
                </div>
                <Progress value={82} className="h-2 bg-slate-100">
                  <div className="h-full bg-green-500" style={{ width: "82%" }}></div>
                </Progress>

                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div>
                    <span className="text-sm">Neutral</span>
                  </div>
                  <span className="font-medium">14%</span>
                </div>
                <Progress value={14} className="h-2 bg-slate-100">
                  <div className="h-full bg-amber-500" style={{ width: "14%" }}></div>
                </Progress>

                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                    <span className="text-sm">Negative</span>
                  </div>
                  <span className="font-medium">4%</span>
                </div>
                <Progress value={4} className="h-2 bg-slate-100">
                  <div className="h-full bg-red-500" style={{ width: "4%" }}></div>
                </Progress>

                <div className="mt-4 p-3 bg-slate-50 rounded-md border">
                  <p className="text-sm font-medium">Common Feedback</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      Helpful
                    </Badge>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      Calming
                    </Badge>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      Well-structured
                    </Badge>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700">
                      Too short
                    </Badge>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700">
                      Want more
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
