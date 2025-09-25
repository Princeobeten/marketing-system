"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts"
import { mockCampaigns } from "@/lib/mock-data"

export function CampaignPerformanceChart() {
  const chartData = mockCampaigns.map((campaign) => ({
    name: campaign.title.split(" ").slice(0, 2).join(" "),
    impressions: campaign.metrics.impressions / 1000, // Convert to thousands
    clicks: campaign.metrics.clicks,
    conversions: campaign.metrics.conversions,
    roas: campaign.metrics.roas,
  }))

  return (
    <div className="h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Bar dataKey="impressions" fill="hsl(var(--primary))" name="Impressions (K)" />
          <Bar dataKey="clicks" fill="hsl(var(--chart-2))" name="Clicks" />
          <Bar dataKey="conversions" fill="hsl(var(--chart-3))" name="Conversions" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
