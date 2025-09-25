import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Star, User, Calendar, MessageSquare, TrendingUp, AlertCircle } from "lucide-react"
import { mockFeedback, getAverageRating, getFeedbackByCategory } from "@/lib/mock-data"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function AdminFeedbackPage() {
  const averageRating = getAverageRating(mockFeedback)
  const feedbackByCategory = getFeedbackByCategory(mockFeedback)
  const recentFeedback = mockFeedback.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "feature":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "bug":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "suggestion":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20"
      case "general":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return "text-green-500"
    if (rating >= 3) return "text-yellow-500"
    return "text-red-500"
  }

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
        />
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Customer Feedback</h1>
              <p className="text-muted-foreground">Monitor and analyze customer feedback and satisfaction</p>
            </div>
            <Button variant="outline">Export Report</Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Feedback</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{mockFeedback.length}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+12</span> this month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{averageRating.toFixed(1)}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+0.2</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Satisfaction Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {Math.round((mockFeedback.filter((f) => f.rating >= 4).length / mockFeedback.length) * 100)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+5%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Issues Reported</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{feedbackByCategory.bug || 0}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-red-500">+1</span> this week
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Category Breakdown */}
          <Card className="border-border bg-card mb-8">
            <CardHeader>
              <CardTitle className="text-foreground">Feedback by Category</CardTitle>
              <CardDescription>Distribution of feedback across different categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(feedbackByCategory).map(([category, count]) => (
                  <div key={category} className="text-center p-4 border border-border rounded-lg">
                    <div className="text-2xl font-bold text-foreground mb-2">{count}</div>
                    <Badge className={getCategoryColor(category)}>{category}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Search and Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search feedback..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Feedback Tabs */}
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList>
              <TabsTrigger value="all">All Feedback</TabsTrigger>
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="high-priority">High Priority</TabsTrigger>
              <TabsTrigger value="bugs">Bug Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {recentFeedback.map((feedback) => (
                <Card key={feedback.id} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                          <User className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{feedback.userName}</div>
                          <div className="text-sm text-muted-foreground">{feedback.userEmail}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getCategoryColor(feedback.category)}>{feedback.category}</Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {feedback.createdAt.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="mb-3">
                      <StarRating rating={feedback.rating} />
                    </div>
                    <p className="text-foreground leading-relaxed mb-4">{feedback.message}</p>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        Reply
                      </Button>
                      <Button size="sm" variant="outline">
                        Mark as Resolved
                      </Button>
                      <Button size="sm" variant="outline">
                        Archive
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="recent" className="space-y-4">
              {recentFeedback.slice(0, 5).map((feedback) => (
                <Card key={feedback.id} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                          <User className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{feedback.userName}</div>
                          <div className="text-sm text-muted-foreground">{feedback.userEmail}</div>
                        </div>
                      </div>
                      <Badge className="bg-green-500/10 text-green-500 border-green-500/20">New</Badge>
                    </div>
                    <div className="mb-3">
                      <StarRating rating={feedback.rating} />
                    </div>
                    <p className="text-foreground leading-relaxed">{feedback.message}</p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="high-priority" className="space-y-4">
              {recentFeedback
                .filter((f) => f.rating <= 2 || f.category === "bug")
                .map((feedback) => (
                  <Card key={feedback.id} className="border-border bg-card border-red-500/20">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{feedback.userName}</div>
                            <div className="text-sm text-muted-foreground">{feedback.userEmail}</div>
                          </div>
                        </div>
                        <Badge className="bg-red-500/10 text-red-500 border-red-500/20">High Priority</Badge>
                      </div>
                      <div className="mb-3">
                        <StarRating rating={feedback.rating} />
                      </div>
                      <p className="text-foreground leading-relaxed">{feedback.message}</p>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>

            <TabsContent value="bugs" className="space-y-4">
              {recentFeedback
                .filter((f) => f.category === "bug")
                .map((feedback) => (
                  <Card key={feedback.id} className="border-border bg-card">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{feedback.userName}</div>
                            <div className="text-sm text-muted-foreground">{feedback.userEmail}</div>
                          </div>
                        </div>
                        <Badge className={getCategoryColor(feedback.category)}>{feedback.category}</Badge>
                      </div>
                      <div className="mb-3">
                        <StarRating rating={feedback.rating} />
                      </div>
                      <p className="text-foreground leading-relaxed">{feedback.message}</p>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
