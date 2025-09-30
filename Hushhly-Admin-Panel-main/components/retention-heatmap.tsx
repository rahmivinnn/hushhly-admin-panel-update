"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface RetentionHeatmapProps {
  cohortType: string
}

export function RetentionHeatmap({ cohortType }: RetentionHeatmapProps) {
  // Generate sample cohort data based on cohort type
  const generateCohortData = () => {
    const cohorts = []
    const periods = cohortType === "daily" ? 14 : cohortType === "weekly" ? 10 : 6

    for (let i = 0; i < periods; i++) {
      const cohort = {
        name: getCohortName(i),
        size: Math.floor(Math.random() * 500) + 100,
        retention: [],
      }

      // Generate retention data for each period
      for (let j = 0; j <= i && j < 10; j++) {
        // Retention decreases over time
        const baseRetention = 100 - j * 8 - Math.random() * 5
        cohort.retention.push(Math.max(0, Math.min(100, baseRetention)))
      }

      cohorts.push(cohort)
    }

    return cohorts
  }

  const getCohortName = (index: number) => {
    const now = new Date()

    if (cohortType === "daily") {
      const date = new Date(now)
      date.setDate(date.getDate() - index)
      return `${date.getMonth() + 1}/${date.getDate()}`
    } else if (cohortType === "weekly") {
      const date = new Date(now)
      date.setDate(date.getDate() - index * 7)
      return `Week ${date.getMonth() + 1}/${date.getDate()}`
    } else {
      const date = new Date(now)
      date.setMonth(date.getMonth() - index)
      return `${date.toLocaleString("default", { month: "short" })}`
    }
  }

  const cohorts = generateCohortData()

  // Get the maximum number of retention periods
  const maxPeriods = Math.max(...cohorts.map((cohort) => cohort.retention.length))

  // Generate period labels (Day 1, Day 2, etc. or Week 1, Week 2, etc.)
  const periodLabels = Array.from({ length: maxPeriods }, (_, i) => {
    if (cohortType === "daily") return `Day ${i + 1}`
    if (cohortType === "weekly") return `Week ${i + 1}`
    return `Month ${i + 1}`
  })

  // Function to get color based on retention percentage
  const getRetentionColor = (value: number) => {
    if (value >= 80) return "bg-green-100 text-green-800"
    if (value >= 60) return "bg-green-50 text-green-700"
    if (value >= 40) return "bg-yellow-50 text-yellow-700"
    if (value >= 20) return "bg-orange-50 text-orange-700"
    return "bg-red-50 text-red-700"
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px]">Cohort</TableHead>
            <TableHead className="w-[100px] text-right">Users</TableHead>
            {periodLabels.map((label, index) => (
              <TableHead key={index} className="text-center w-[80px]">
                {label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {cohorts.map((cohort, cohortIndex) => (
            <TableRow key={cohortIndex}>
              <TableCell className="font-medium">{cohort.name}</TableCell>
              <TableCell className="text-right">{cohort.size}</TableCell>
              {Array.from({ length: maxPeriods }, (_, periodIndex) => {
                const retentionValue = cohort.retention[periodIndex]
                return (
                  <TableCell
                    key={periodIndex}
                    className={`text-center ${periodIndex < cohort.retention.length ? getRetentionColor(retentionValue) : ""}`}
                  >
                    {periodIndex < cohort.retention.length ? `${Math.round(retentionValue)}%` : "-"}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
