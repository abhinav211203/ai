"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Shield, Brain, Route, Clock, MapPin } from "lucide-react"

interface SafetyData {
  crime: {
    level: string
    incidents: number
    types: string[]
    trend: string
  }
  lighting: {
    quality: string
    coverage: number
    darkSpots: number
  }
  weather: {
    condition: string
    visibility: string
    temperature: number
    alerts: string[]
  }
}

interface AIAnalysisProps {
  location: string
  safetyData: SafetyData
}

interface AIInsight {
  type: "warning" | "recommendation" | "positive"
  title: string
  description: string
  confidence: number
}

interface RouteRecommendation {
  name: string
  safetyScore: number
  duration: string
  highlights: string[]
  warnings: string[]
}

export default function AISafetyAnalysis({ location, safetyData }: AIAnalysisProps) {
  const [analysis, setAnalysis] = useState<{
    overallScore: number
    insights: AIInsight[]
    recommendations: RouteRecommendation[]
    personalizedAdvice: string[]
  } | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Simulate AI analysis processing
  const generateAIAnalysis = async () => {
    setIsAnalyzing(true)

    // Simulate AI processing time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Calculate overall safety score based on multiple factors
    const crimeScore = safetyData.crime.level === "Low" ? 85 : safetyData.crime.level === "Medium" ? 65 : 35
    const lightingScore = safetyData.lighting.coverage
    const weatherScore =
      safetyData.weather.condition === "Clear" ? 90 : safetyData.weather.condition === "Cloudy" ? 75 : 50

    const overallScore = Math.round(crimeScore * 0.5 + lightingScore * 0.3 + weatherScore * 0.2)

    // Generate AI insights
    const insights: AIInsight[] = []

    if (safetyData.crime.incidents > 5) {
      insights.push({
        type: "warning",
        title: "Elevated Crime Activity",
        description: `${safetyData.crime.incidents} incidents reported in the past 30 days. Exercise extra caution.`,
        confidence: 92,
      })
    }

    if (safetyData.lighting.darkSpots > 3) {
      insights.push({
        type: "warning",
        title: "Poor Lighting Coverage",
        description: `${safetyData.lighting.darkSpots} dark spots identified. Consider alternative routes after sunset.`,
        confidence: 88,
      })
    }

    if (safetyData.weather.alerts.length > 0) {
      insights.push({
        type: "warning",
        title: "Weather Advisory",
        description: `Active weather alerts may impact visibility and safety conditions.`,
        confidence: 95,
      })
    }

    if (overallScore > 75) {
      insights.push({
        type: "positive",
        title: "Generally Safe Area",
        description: "This location shows favorable safety indicators across multiple factors.",
        confidence: 87,
      })
    }

    insights.push({
      type: "recommendation",
      title: "AI Safety Recommendation",
      description: "Based on current data patterns, consider traveling during daylight hours when possible.",
      confidence: 91,
    })

    // Generate route recommendations
    const recommendations: RouteRecommendation[] = [
      {
        name: "Safest Route",
        safetyScore: Math.min(overallScore + 15, 95),
        duration: "12 min",
        highlights: ["Well-lit streets", "High foot traffic", "Police patrol area"],
        warnings: ["2 min longer than fastest route"],
      },
      {
        name: "Balanced Route",
        safetyScore: overallScore,
        duration: "10 min",
        highlights: ["Moderate lighting", "Mixed commercial area"],
        warnings: ["One dark intersection"],
      },
      {
        name: "Fastest Route",
        safetyScore: Math.max(overallScore - 20, 25),
        duration: "8 min",
        highlights: ["Direct path", "Less traffic"],
        warnings: ["Poor lighting", "Isolated areas", "Recent incidents reported"],
      },
    ]

    // Generate personalized advice
    const personalizedAdvice = [
      "Stay alert and aware of your surroundings",
      "Keep your phone charged and accessible",
      "Share your location with trusted contacts",
      "Avoid wearing headphones at full volume",
      "Trust your instincts - if something feels wrong, seek help",
    ]

    if (safetyData.lighting.coverage < 70) {
      personalizedAdvice.push("Carry a flashlight or use phone flashlight in dark areas")
    }

    if (safetyData.crime.incidents > 3) {
      personalizedAdvice.push("Consider traveling with others when possible")
    }

    setAnalysis({
      overallScore,
      insights,
      recommendations,
      personalizedAdvice,
    })

    setIsAnalyzing(false)
  }

  useEffect(() => {
    generateAIAnalysis()
  }, [location, safetyData])

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100"
    if (score >= 60) return "bg-yellow-100"
    return "bg-red-100"
  }

  if (isAnalyzing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 animate-pulse" />
            AI Safety Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-sm text-gray-600">Analyzing safety data with AI...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!analysis) return null

  return (
    <div className="space-y-6">
      {/* Overall Safety Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            AI Safety Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className={`text-4xl font-bold ${getScoreColor(analysis.overallScore)}`}>{analysis.overallScore}</div>
            <div className="flex-1">
              <Progress value={analysis.overallScore} className="h-3" />
              <p className="text-sm text-gray-600 mt-1">Overall safety assessment for {location}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analysis.insights.map((insight, index) => (
              <div key={index} className="flex gap-3 p-3 rounded-lg border">
                <div className="flex-shrink-0">
                  {insight.type === "warning" && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
                  {insight.type === "positive" && <Shield className="h-5 w-5 text-green-600" />}
                  {insight.type === "recommendation" && <Brain className="h-5 w-5 text-blue-600" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{insight.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                  <Badge variant="secondary" className="mt-2">
                    {insight.confidence}% confidence
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Route Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="h-5 w-5" />
            AI Route Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analysis.recommendations.map((route, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{route.name}</h4>
                  <div className="flex items-center gap-2">
                    <Badge className={getScoreBg(route.safetyScore)}>
                      <span className={getScoreColor(route.safetyScore)}>{route.safetyScore}% Safe</span>
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      {route.duration}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-sm font-medium text-green-700 mb-2">Highlights</h5>
                    <ul className="text-sm space-y-1">
                      {route.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {route.warnings.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-yellow-700 mb-2">Considerations</h5>
                      <ul className="text-sm space-y-1">
                        {route.warnings.map((warning, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                            {warning}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Button className="w-full mt-3" variant={index === 0 ? "default" : "outline"}>
                  <MapPin className="h-4 w-4 mr-2" />
                  Select {route.name}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Personalized Safety Advice */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Personalized Safety Advice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {analysis.personalizedAdvice.map((advice, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm">{advice}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
