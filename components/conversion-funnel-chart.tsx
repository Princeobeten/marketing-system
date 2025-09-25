"use client"

export function ConversionFunnelChart() {
  const funnelData = [
    { stage: "Impressions", value: 259000, percentage: 100, color: "bg-blue-500" },
    { stage: "Clicks", value: 7770, percentage: 3.0, color: "bg-green-500" },
    { stage: "Visits", value: 6993, percentage: 2.7, color: "bg-yellow-500" },
    { stage: "Leads", value: 1049, percentage: 0.4, color: "bg-orange-500" },
    { stage: "Conversions", value: 388, percentage: 0.15, color: "bg-red-500" },
  ]

  return (
    <div className="space-y-4">
      {funnelData.map((stage, index) => (
        <div key={stage.stage} className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">{stage.stage}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">{stage.value.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">({stage.percentage}%)</span>
            </div>
          </div>
          <div className="relative">
            <div className="w-full bg-muted rounded h-8 flex items-center">
              <div
                className={`${stage.color} h-6 rounded mx-1 flex items-center justify-center text-white text-xs font-medium`}
                style={{ width: `${Math.max(stage.percentage * 3, 10)}%` }}
              >
                {stage.percentage >= 1 && `${stage.percentage}%`}
              </div>
            </div>
          </div>
          {index < funnelData.length - 1 && (
            <div className="flex justify-center mt-2">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground opacity-50" />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
