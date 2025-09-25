import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Download, TrendingUp, TrendingDown, Eye, MousePointer, ShoppingCart, DollarSign } from "lucide-react"
import { mockCampaigns, calculateTotalMetrics } from "@/lib/mock-data"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { AnalyticsChart } from "@/components/analytics-chart"
import { ConversionFunnelChart } from "@/components/conversion-funnel-chart"
import { CampaignPerformanceChart } from "@/components/campaign-performance-chart"

export default function AnalyticsPage() {
  const totalMetrics = calculateTotalMetrics(mockCampaigns)
  const totalCTR = totalMetrics.clicks > 0 ? (totalMetrics.clicks / totalMetrics.impressions) * 100 : 0
  const totalCPC = totalMetrics.clicks > 0 ? totalMetrics.spend / totalMetrics.clicks : 0
  const totalROAS = totalMetrics.spend > 0 ? (totalMetrics.conversions * 50) / totalMetrics.spend : 0
  const conversionRate = totalMetrics.clicks > 0 ? (totalMetrics.conversions / totalMetrics.clicks) * 100 : 0

  const topCampaigns = mockCampaigns
    .filter((c) => c.status === "active" || c.status === "completed")
    .sort((a, b) => b.metrics.roas - a.metrics.roas)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
              <p className="text-muted-foreground">Comprehensive insights into your marketing performance</p>
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="30">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                  <SelectItem value="365">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Custom Range
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="campaigns">Campaign Performance</TabsTrigger>
              <TabsTrigger value="audience">Audience Insights</TabsTrigger>
              <TabsTrigger value="conversion">Conversion Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Performance Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-border bg-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Impressions</CardTitle>
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                      {totalMetrics.impressions.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-500">+12.5%</span>
                      <span className="text-muted-foreground">vs last period</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Click-Through Rate</CardTitle>
                    <MousePointer className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{totalCTR.toFixed(2)}%</div>
                    <div className="flex items-center gap-1 text-xs">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-500">+0.3%</span>
                      <span className="text-muted-foreground">vs last period</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Conversion Rate</CardTitle>
                    <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{conversionRate.toFixed(2)}%</div>
                    <div className="flex items-center gap-1 text-xs">
                      <TrendingDown className="h-3 w-3 text-red-500" />
                      <span className="text-red-500">-0.1%</span>
                      <span className="text-muted-foreground">vs last period</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Return on Ad Spend</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{totalROAS.toFixed(1)}x</div>
                    <div className="flex items-center gap-1 text-xs">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-500">+0.4x</span>
                      <span className="text-muted-foreground">vs last period</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Performance Trends</CardTitle>
                    <CardDescription>Key metrics over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart />
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Conversion Funnel</CardTitle>
                    <CardDescription>User journey from impression to conversion</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ConversionFunnelChart />
                  </CardContent>
                </Card>
              </div>

              {/* Top Performing Campaigns */}
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-foreground">Top Performing Campaigns</CardTitle>
                  <CardDescription>Campaigns ranked by ROAS</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topCampaigns.map((campaign, index) => (
                      <div
                        key={campaign.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{campaign.title}</div>
                            <div className="text-sm text-muted-foreground">{campaign.description}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="text-center">
                            <div className="font-medium text-foreground">
                              {campaign.metrics.impressions.toLocaleString()}
                            </div>
                            <div className="text-muted-foreground">Impressions</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-foreground">{campaign.metrics.ctr}%</div>
                            <div className="text-muted-foreground">CTR</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-foreground">{campaign.metrics.roas}x</div>
                            <div className="text-muted-foreground">ROAS</div>
                          </div>
                          <Badge variant="secondary">{campaign.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="campaigns" className="space-y-6">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-foreground">Campaign Performance Comparison</CardTitle>
                  <CardDescription>Compare performance across all campaigns</CardDescription>
                </CardHeader>
                <CardContent>
                  <CampaignPerformanceChart />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Campaign Status Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {["active", "draft", "paused", "completed"].map((status) => {
                        const count = mockCampaigns.filter((c) => c.status === status).length
                        const percentage = (count / mockCampaigns.length) * 100
                        return (
                          <div key={status} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-3 h-3 rounded-full ${
                                  status === "active"
                                    ? "bg-green-500"
                                    : status === "draft"
                                      ? "bg-gray-500"
                                      : status === "paused"
                                        ? "bg-yellow-500"
                                        : "bg-blue-500"
                                }`}
                              />
                              <span className="text-foreground capitalize">{status}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-foreground font-medium">{count}</span>
                              <span className="text-muted-foreground">({percentage.toFixed(0)}%)</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Budget Utilization</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Total Budget</span>
                        <span className="text-foreground font-medium">$50,000</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Spent</span>
                        <span className="text-foreground font-medium">${totalMetrics.spend.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Remaining</span>
                        <span className="text-foreground font-medium">
                          ${(50000 - totalMetrics.spend).toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(totalMetrics.spend / 50000) * 100}%` }}
                        />
                      </div>
                      <div className="text-center text-sm text-muted-foreground">
                        {((totalMetrics.spend / 50000) * 100).toFixed(1)}% utilized
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="audience" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Demographics</CardTitle>
                    <CardDescription>Audience breakdown by age and gender</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { label: "18-24", value: 15, color: "bg-chart-1" },
                        { label: "25-34", value: 35, color: "bg-chart-2" },
                        { label: "35-44", value: 28, color: "bg-chart-3" },
                        { label: "45-54", value: 15, color: "bg-chart-4" },
                        { label: "55+", value: 7, color: "bg-chart-5" },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded ${item.color}`} />
                          <div className="flex-1 flex items-center justify-between">
                            <span className="text-foreground">{item.label}</span>
                            <span className="text-muted-foreground">{item.value}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Geographic Distribution</CardTitle>
                    <CardDescription>Top performing locations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { location: "United States", percentage: 45, conversions: 156 },
                        { location: "Canada", percentage: 18, conversions: 67 },
                        { location: "United Kingdom", percentage: 12, conversions: 43 },
                        { location: "Australia", percentage: 10, conversions: 32 },
                        { location: "Germany", percentage: 8, conversions: 28 },
                        { location: "Others", percentage: 7, conversions: 22 },
                      ].map((item) => (
                        <div key={item.location} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-foreground text-sm">{item.location}</span>
                              <span className="text-muted-foreground text-sm">{item.percentage}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: `${item.percentage}%` }} />
                            </div>
                          </div>
                          <div className="ml-4 text-right">
                            <div className="text-foreground font-medium">{item.conversions}</div>
                            <div className="text-muted-foreground text-xs">conversions</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="conversion" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Conversion Sources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { source: "Google Ads", conversions: 145, percentage: 38 },
                        { source: "Facebook Ads", conversions: 98, percentage: 26 },
                        { source: "LinkedIn Ads", conversions: 67, percentage: 18 },
                        { source: "Twitter Ads", conversions: 43, percentage: 11 },
                        { source: "Others", conversions: 25, percentage: 7 },
                      ].map((item) => (
                        <div key={item.source} className="flex items-center justify-between">
                          <span className="text-foreground text-sm">{item.source}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-foreground font-medium">{item.conversions}</span>
                            <span className="text-muted-foreground text-sm">({item.percentage}%)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Device Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { device: "Desktop", ctr: 3.2, cvr: 5.8 },
                        { device: "Mobile", ctr: 2.8, cvr: 4.2 },
                        { device: "Tablet", ctr: 2.1, cvr: 3.9 },
                      ].map((item) => (
                        <div key={item.device} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-foreground font-medium">{item.device}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">CTR: </span>
                              <span className="text-foreground">{item.ctr}%</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">CVR: </span>
                              <span className="text-foreground">{item.cvr}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Time Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Best performing hours</div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-foreground">2:00 PM - 4:00 PM</span>
                            <span className="text-green-500">+24%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-foreground">7:00 PM - 9:00 PM</span>
                            <span className="text-green-500">+18%</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Best performing days</div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-foreground">Tuesday</span>
                            <span className="text-green-500">+15%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-foreground">Wednesday</span>
                            <span className="text-green-500">+12%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
