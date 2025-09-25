"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { name: "Jan", impressions: 45000, clicks: 1350, conversions: 67, spend: 3200 },
  { name: "Feb", impressions: 52000, clicks: 1560, conversions: 78, spend: 3800 },
  { name: "Mar", impressions: 48000, clicks: 1440, conversions: 72, spend: 3500 },
  { name: "Apr", impressions: 61000, clicks: 1830, conversions: 91, spend: 4200 },
  { name: "May", impressions: 55000, clicks: 1650, conversions: 82, spend: 3900 },
  { name: "Jun", impressions: 67000, clicks: 2010, conversions: 100, spend: 4500 },
]

export function AnalyticsChart() {
  return (
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="impressions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="clicks" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Area
            type="monotone"
            dataKey="impressions"
            stroke="hsl(var(--primary))"
            fillOpacity={1}
            fill="url(#impressions)"
          />
          <Area type="monotone" dataKey="clicks" stroke="hsl(var(--chart-2))" fillOpacity={1} fill="url(#clicks)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
