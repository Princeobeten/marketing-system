"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, MessageSquare, Send, User, Calendar, ArrowLeft } from "lucide-react"
import { mockFeedback, getAverageRating, getFeedbackByCategory } from "@/lib/mock-data"
import Link from "next/link"

export default function FeedbackPage() {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const averageRating = getAverageRating(mockFeedback)
  const feedbackByCategory = getFeedbackByCategory(mockFeedback)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    // Here you would typically send the feedback to your backend
  }

  const StarRating = ({ value, onChange, readonly = false }: any) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readonly}
            className={`p-1 ${readonly ? "cursor-default" : "cursor-pointer"}`}
            onClick={() => !readonly && onChange?.(star)}
            onMouseEnter={() => !readonly && setHoveredRating(star)}
            onMouseLeave={() => !readonly && setHoveredRating(0)}
          >
            <Star
              className={`h-5 w-5 ${
                star <= (hoveredRating || value) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
              }`}
            />
          </button>
        ))}
      </div>
    )
  }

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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <MessageSquare className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">Customer Feedback</h1>
            </div>
            <Button variant="outline" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="submit" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="submit">Submit Feedback</TabsTrigger>
            <TabsTrigger value="view">View Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="submit" className="space-y-6">
            {!isSubmitted ? (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">We Value Your Feedback</h2>
                  <p className="text-muted-foreground text-lg">
                    Help us improve our marketing platform by sharing your thoughts and suggestions
                  </p>
                </div>

                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Share Your Experience</CardTitle>
                    <CardDescription>
                      Your feedback helps us build better features and improve our service
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Your Name</Label>
                          <Input id="name" placeholder="Enter your name" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" type="email" placeholder="Enter your email" required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="category">Feedback Category</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select feedback category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Feedback</SelectItem>
                            <SelectItem value="feature">Feature Request</SelectItem>
                            <SelectItem value="bug">Bug Report</SelectItem>
                            <SelectItem value="suggestion">Suggestion</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Overall Rating</Label>
                        <div className="flex items-center gap-4">
                          <StarRating value={rating} onChange={setRating} />
                          <span className="text-sm text-muted-foreground">
                            {rating > 0 && `${rating} out of 5 stars`}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Your Feedback</Label>
                        <Textarea
                          id="message"
                          placeholder="Please share your detailed feedback, suggestions, or report any issues you've encountered..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full">
                        <Send className="h-4 w-4 mr-2" />
                        Submit Feedback
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="border-border bg-card text-center">
                <CardContent className="p-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 mx-auto mb-6">
                    <MessageSquare className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Thank You!</h3>
                  <p className="text-muted-foreground mb-6">
                    Your feedback has been submitted successfully. We appreciate you taking the time to help us improve
                    our platform.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)}>Submit Another Feedback</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="view" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Community Feedback</h2>
              <p className="text-muted-foreground text-lg">See what other users are saying about our platform</p>
            </div>

            {/* Feedback Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-foreground mb-2">{mockFeedback.length}</div>
                  <div className="text-sm text-muted-foreground">Total Feedback</div>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-3xl font-bold text-foreground">{averageRating.toFixed(1)}</span>
                    <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </CardContent>
              </Card>
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {Math.round((mockFeedback.filter((f) => f.rating >= 4).length / mockFeedback.length) * 100)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                </CardContent>
              </Card>
            </div>

            {/* Category Breakdown */}
            <Card className="border-border bg-card mb-8">
              <CardHeader>
                <CardTitle className="text-foreground">Feedback by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(feedbackByCategory).map(([category, count]) => (
                    <Badge key={category} className={getCategoryColor(category)}>
                      {category}: {count}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Feedback */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Recent Feedback</h3>
              {mockFeedback
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                .slice(0, 10)
                .map((feedback) => (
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
                        <StarRating value={feedback.rating} readonly />
                      </div>
                      <p className="text-foreground leading-relaxed">{feedback.message}</p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
