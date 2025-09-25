import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { DollarSign, Eye, MousePointer, ShoppingCart, Calendar, Plus } from "lucide-react"
import Link from "next/link"
import { mockCampaigns, calculateTotalMetrics, getActiveCampaigns } from "@/lib/mock-data"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { CampaignChart } from "@/components/campaign-chart"

export default function DashboardPage() {
  const totalMetrics = calculateTotalMetrics(mockCampaigns)
  const activeCampaigns = getActiveCampaigns(mockCampaigns)
  const totalCTR = totalMetrics.clicks > 0 ? (totalMetrics.clicks / totalMetrics.impressions) * 100 : 0
  const totalCPC = totalMetrics.clicks > 0 ? totalMetrics.spend / totalMetrics.clicks : 0
  const totalROAS = totalMetrics.spend > 0 ? (totalMetrics.conversions * 50) / totalMetrics.spend : 0

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with your campaigns.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Last 30 days
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Campaign
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Impressions</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{totalMetrics.impressions.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+12.5%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Clicks</CardTitle>
                <MousePointer className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{totalMetrics.clicks.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+8.2%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Conversions</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{totalMetrics.conversions.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+15.3%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Spend</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">${totalMetrics.spend.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-red-500">+5.1%</span> from last month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground">Campaign Performance</CardTitle>
                <CardDescription>Monthly performance trends</CardDescription>
              </CardHeader>
              <CardContent>
                <CampaignChart />
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-foreground">Key Performance Indicators</CardTitle>
                <CardDescription>Current campaign metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Click-Through Rate</span>
                    <span className="text-sm text-muted-foreground">{totalCTR.toFixed(2)}%</span>
                  </div>
                  <Progress value={totalCTR} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Cost Per Click</span>
                    <span className="text-sm text-muted-foreground">${totalCPC.toFixed(2)}</span>
                  </div>
                  <Progress value={(totalCPC / 5) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Return on Ad Spend</span>
                    <span className="text-sm text-muted-foreground">{totalROAS.toFixed(1)}x</span>
                  </div>
                  <Progress value={(totalROAS / 10) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Active Campaigns */}
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Active Campaigns</CardTitle>
                  <CardDescription>Currently running marketing campaigns</CardDescription>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/campaigns">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeCampaigns.map((campaign) => (
                  <div
                    key={campaign.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">{campaign.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {campaign.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{campaign.description}</p>
                      <div className="flex items-center gap-6 text-sm">
                        <span className="text-muted-foreground">
                          Impressions:{" "}
                          <span className="text-foreground font-medium">
                            {campaign.metrics.impressions.toLocaleString()}
                          </span>
                        </span>
                        <span className="text-muted-foreground">
                          CTR: <span className="text-foreground font-medium">{campaign.metrics.ctr}%</span>
                        </span>
                        <span className="text-muted-foreground">
                          ROAS: <span className="text-foreground font-medium">{campaign.metrics.roas}x</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
