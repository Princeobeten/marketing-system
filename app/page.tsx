import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Users, Target, TrendingUp, MessageSquare, Settings } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <BarChart3 className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">MarketingHub</h1>
            </div>
            <nav className="flex items-center gap-6">
              <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <Link href="/feedback" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Feedback
              </Link>
              <Button>Get Started</Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-4">
            Marketing Management Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">Streamline Your Marketing Operations</h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 leading-relaxed">
            Manage campaigns, track performance, and gather customer feedback all in one powerful platform. Built for
            modern marketing teams who demand efficiency and results.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">Launch Dashboard</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/feedback">Customer Portal</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Everything you need to succeed</h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive tools for campaign management, analytics, and customer engagement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-border bg-card hover:bg-accent/50 transition-colors">
            <CardHeader>
              <Target className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Campaign Management</CardTitle>
              <CardDescription>
                Create, manage, and track marketing campaigns with detailed performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Campaign creation and scheduling</li>
                <li>• Performance tracking</li>
                <li>• ROI analysis</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:bg-accent/50 transition-colors">
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Analytics & Reports</CardTitle>
              <CardDescription>
                Real-time analytics and comprehensive reporting for data-driven decisions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Real-time dashboards</li>
                <li>• Custom reports</li>
                <li>• Performance insights</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:bg-accent/50 transition-colors">
            <CardHeader>
              <MessageSquare className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Customer Feedback</CardTitle>
              <CardDescription>
                Collect and analyze customer feedback to improve your marketing strategies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Feedback collection</li>
                <li>• Sentiment analysis</li>
                <li>• Customer insights</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:bg-accent/50 transition-colors">
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage team members and customer accounts with role-based access control
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Team collaboration</li>
                <li>• Role management</li>
                <li>• Access control</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:bg-accent/50 transition-colors">
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Track key performance indicators and measure campaign effectiveness</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• KPI tracking</li>
                <li>• Conversion metrics</li>
                <li>• Goal monitoring</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border bg-card hover:bg-accent/50 transition-colors">
            <CardHeader>
              <Settings className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Automation Tools</CardTitle>
              <CardDescription>Automate repetitive tasks and streamline your marketing workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Workflow automation</li>
                <li>• Scheduled campaigns</li>
                <li>• Smart notifications</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-16">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to transform your marketing?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of marketing teams who trust MarketingHub to drive their success
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" variant="secondary">
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Schedule Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                <BarChart3 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">MarketingHub</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 MarketingHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
