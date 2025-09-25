"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { name: "Jan", impressions: 45000, clicks: 1350, conversions: 67 },
  { name: "Feb", impressions: 52000, clicks: 1560, conversions: 78 },
  { name: "Mar", impressions: 48000, clicks: 1440, conversions: 72 },
  { name: "Apr", impressions: 61000, clicks: 1830, conversions: 91 },
  { name: "May", impressions: 55000, clicks: 1650, conversions: 82 },
  { name: "Jun", impressions: 67000, clicks: 2010, conversions: 100 },
]

export function CampaignChart() {
  return (
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Line type="monotone" dataKey="impressions" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="clicks" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="conversions" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
