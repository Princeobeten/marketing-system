export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}

export interface Campaign {
  id: string
  title: string
  description: string
  startDate: Date
  endDate: Date
  status: "draft" | "active" | "paused" | "completed"
  metrics: {
    impressions: number
    clicks: number
    conversions: number
    spend: number
    ctr: number
    cpc: number
    roas: number
  }
}

export interface Feedback {
  id: string
  userId: string
  userName: string
  userEmail: string
  message: string
  rating: number
  category: "general" | "feature" | "bug" | "suggestion"
  createdAt: Date
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@example.com",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike.chen@example.com",
    createdAt: new Date("2024-03-10"),
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    createdAt: new Date("2024-03-25"),
  },
]

// Mock Campaigns
export const mockCampaigns: Campaign[] = [
  {
    id: "1",
    title: "Spring Product Launch",
    description: "Comprehensive campaign for our new product line launch targeting young professionals",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-04-30"),
    status: "active",
    metrics: {
      impressions: 125000,
      clicks: 3750,
      conversions: 187,
      spend: 8500,
      ctr: 3.0,
      cpc: 2.27,
      roas: 4.2,
    },
  },
  {
    id: "2",
    title: "Summer Sale Campaign",
    description: "Seasonal promotion campaign with focus on mobile users and social media engagement",
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-08-31"),
    status: "draft",
    metrics: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      spend: 0,
      ctr: 0,
      cpc: 0,
      roas: 0,
    },
  },
  {
    id: "3",
    title: "Brand Awareness Drive",
    description: "Multi-channel brand awareness campaign targeting enterprise customers",
    startDate: new Date("2024-01-15"),
    endDate: new Date("2024-03-15"),
    status: "completed",
    metrics: {
      impressions: 89000,
      clicks: 2670,
      conversions: 134,
      spend: 6200,
      ctr: 3.0,
      cpc: 2.32,
      roas: 3.8,
    },
  },
  {
    id: "4",
    title: "Holiday Special Promotion",
    description: "End-of-year holiday campaign with special offers and gift promotions",
    startDate: new Date("2024-11-15"),
    endDate: new Date("2024-12-31"),
    status: "paused",
    metrics: {
      impressions: 45000,
      clicks: 1350,
      conversions: 67,
      spend: 3100,
      ctr: 3.0,
      cpc: 2.3,
      roas: 3.5,
    },
  },
]

// Mock Feedback
export const mockFeedback: Feedback[] = [
  {
    id: "1",
    userId: "1",
    userName: "John Smith",
    userEmail: "john.smith@example.com",
    message: "The new campaign dashboard is fantastic! Much easier to track performance metrics.",
    rating: 5,
    category: "feature",
    createdAt: new Date("2024-03-20"),
  },
  {
    id: "2",
    userId: "2",
    userName: "Sarah Johnson",
    userEmail: "sarah.johnson@example.com",
    message: "Would love to see more detailed analytics on customer demographics.",
    rating: 4,
    category: "suggestion",
    createdAt: new Date("2024-03-18"),
  },
  {
    id: "3",
    userId: "3",
    userName: "Mike Chen",
    userEmail: "mike.chen@example.com",
    message: "Experiencing some issues with the campaign export feature. It seems to timeout on large datasets.",
    rating: 3,
    category: "bug",
    createdAt: new Date("2024-03-15"),
  },
  {
    id: "4",
    userId: "4",
    userName: "Emily Davis",
    userEmail: "emily.davis@example.com",
    message: "Overall great platform! The automation features have saved us so much time.",
    rating: 5,
    category: "general",
    createdAt: new Date("2024-03-12"),
  },
  {
    id: "5",
    userId: "1",
    userName: "John Smith",
    userEmail: "john.smith@example.com",
    message: "The mobile app could use some improvements. Sometimes it's slow to load campaign data.",
    rating: 3,
    category: "suggestion",
    createdAt: new Date("2024-03-10"),
  },
]

// Analytics helper functions
export function calculateTotalMetrics(campaigns: Campaign[]) {
  return campaigns.reduce(
    (totals, campaign) => ({
      impressions: totals.impressions + campaign.metrics.impressions,
      clicks: totals.clicks + campaign.metrics.clicks,
      conversions: totals.conversions + campaign.metrics.conversions,
      spend: totals.spend + campaign.metrics.spend,
    }),
    { impressions: 0, clicks: 0, conversions: 0, spend: 0 },
  )
}

export function getActiveCampaigns(campaigns: Campaign[]) {
  return campaigns.filter((campaign) => campaign.status === "active")
}

export function getAverageRating(feedback: Feedback[]) {
  if (feedback.length === 0) return 0
  return feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length
}

export function getFeedbackByCategory(feedback: Feedback[]) {
  return feedback.reduce(
    (acc, f) => {
      acc[f.category] = (acc[f.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
}
