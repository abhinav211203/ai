"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Map, Navigation, Route, MapPin, Clock, Shield, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react"

interface RouteOption {
  id: string
  name: string
  safetyScore: number
  duration: string
  distance: string
  highlights: string[]
  warnings: string[]
  waypoints: Array<{
    lat: number
    lng: number
    type: "start" | "waypoint" | "end"
    description: string
  }>
}

interface RouteVisualizationProps {
  origin: string
  destination: string
  onRouteSelect: (route: RouteOption) => void
}

export default function RouteVisualization({ origin, destination, onRouteSelect }: RouteVisualizationProps) {
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [showMap, setShowMap] = useState(true)

  // Mock route data - in a real app, this would come from routing APIs
  const routes: RouteOption[] = [
    {
      id: "safest",
      name: "Safest Route",
      safetyScore: 92,
      duration: "14 min",
      distance: "1.2 miles",
      highlights: [
        "Well-lit main streets",
        "High pedestrian traffic",
        "Police patrol area",
        "Emergency call boxes",
        "CCTV coverage",
      ],
      warnings: ["3 minutes longer than fastest route"],
      waypoints: [
        { lat: 37.7749, lng: -122.4194, type: "start", description: "Starting location" },
        { lat: 37.7849, lng: -122.4094, type: "waypoint", description: "Main Street (well-lit)" },
        { lat: 37.7949, lng: -122.3994, type: "waypoint", description: "Police station nearby" },
        { lat: 37.8049, lng: -122.3894, type: "end", description: "Destination" },
      ],
    },
    {
      id: "balanced",
      name: "Balanced Route",
      safetyScore: 78,
      duration: "12 min",
      distance: "1.0 miles",
      highlights: ["Moderate lighting", "Mixed residential/commercial", "Some foot traffic", "Bus stops nearby"],
      warnings: ["One poorly lit intersection", "Construction zone ahead"],
      waypoints: [
        { lat: 37.7749, lng: -122.4194, type: "start", description: "Starting location" },
        { lat: 37.7829, lng: -122.4114, type: "waypoint", description: "Residential area" },
        { lat: 37.7909, lng: -122.4034, type: "waypoint", description: "Commercial district" },
        { lat: 37.8049, lng: -122.3894, type: "end", description: "Destination" },
      ],
    },
    {
      id: "fastest",
      name: "Fastest Route",
      safetyScore: 54,
      duration: "9 min",
      distance: "0.8 miles",
      highlights: ["Direct path", "Less traffic", "Shorter distance"],
      warnings: [
        "Poor lighting on side streets",
        "Isolated areas",
        "Recent crime incidents",
        "Limited visibility",
        "No emergency services nearby",
      ],
      waypoints: [
        { lat: 37.7749, lng: -122.4194, type: "start", description: "Starting location" },
        { lat: 37.7899, lng: -122.4044, type: "waypoint", description: "Side street (poorly lit)" },
        { lat: 37.8049, lng: -122.3894, type: "end", description: "Destination" },
      ],
    },
  ]

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100 border-green-200"
    if (score >= 60) return "bg-yellow-100 border-yellow-200"
    return "bg-red-100 border-red-200"
  }

  const handleRouteSelect = (route: RouteOption) => {
    setSelectedRoute(route.id)
    onRouteSelect(route)
  }

  return (
    <div className="space-y-6">
      {/* Map Visualization */}
      {showMap && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="h-5 w-5" />
              Route Visualization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative bg-slate-100 rounded-lg h-64 flex items-center justify-center">
              {/* Mock map interface */}
              <div className="absolute inset-4 bg-white rounded border-2 border-dashed border-slate-300 flex flex-col items-center justify-center">
                <Map className="h-12 w-12 text-slate-400 mb-2" />
                <p className="text-slate-600 text-center text-sm">
                  Interactive map showing route options
                  <br />
                  <span className="text-xs text-slate-500">
                    From: {origin} → To: {destination}
                  </span>
                </p>
                <div className="flex gap-2 mt-3">
                  <div className="flex items-center gap-1 text-xs">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Safest</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>Balanced</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Fastest</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Route Options */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Route className="h-5 w-5" />
          Route Recommendations
        </h3>

        {routes.map((route, index) => (
          <Card
            key={route.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedRoute === route.id ? "ring-2 ring-blue-500 border-blue-200" : ""
            }`}
            onClick={() => handleRouteSelect(route)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      index === 0 ? "bg-green-500" : index === 1 ? "bg-yellow-500" : "bg-red-500"
                    }`}
                  ></div>
                  <CardTitle className="text-lg">{route.name}</CardTitle>
                  {selectedRoute === route.id && <CheckCircle className="h-5 w-5 text-blue-600" />}
                </div>
                <Badge className={`${getScoreBg(route.safetyScore)} ${getScoreColor(route.safetyScore)} border`}>
                  {route.safetyScore}% Safe
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Route Stats */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-slate-500" />
                  <span>{route.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Navigation className="h-4 w-4 text-slate-500" />
                  <span>{route.distance}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="h-4 w-4 text-slate-500" />
                  <span>Safety: {route.safetyScore}/100</span>
                </div>
              </div>

              {/* Safety Score Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Safety Score</span>
                  <span className={`font-medium ${getScoreColor(route.safetyScore)}`}>{route.safetyScore}/100</span>
                </div>
                <Progress value={route.safetyScore} className="h-2" />
              </div>

              {/* Route Details */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Highlights */}
                <div>
                  <h5 className="text-sm font-medium text-green-700 mb-2 flex items-center gap-1">
                    <CheckCircle className="h-4 w-4" />
                    Safety Features
                  </h5>
                  <ul className="text-sm space-y-1">
                    {route.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Warnings */}
                {route.warnings.length > 0 && (
                  <div>
                    <h5 className="text-sm font-medium text-yellow-700 mb-2 flex items-center gap-1">
                      <AlertTriangle className="h-4 w-4" />
                      Considerations
                    </h5>
                    <ul className="text-sm space-y-1">
                      {route.warnings.map((warning, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Waypoints */}
              <div>
                <h5 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Route Waypoints
                </h5>
                <div className="space-y-2">
                  {route.waypoints.map((waypoint, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          waypoint.type === "start"
                            ? "bg-blue-500"
                            : waypoint.type === "end"
                              ? "bg-red-500"
                              : "bg-gray-400"
                        }`}
                      ></div>
                      <span className="text-slate-600">{waypoint.description}</span>
                      {i < route.waypoints.length - 1 && <ArrowRight className="h-3 w-3 text-slate-400" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <Button
                className={`w-full ${
                  index === 0
                    ? "bg-green-600 hover:bg-green-700"
                    : index === 1
                      ? "bg-yellow-600 hover:bg-yellow-700"
                      : "bg-slate-600 hover:bg-slate-700"
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  handleRouteSelect(route)
                }}
              >
                <Navigation className="h-4 w-4 mr-2" />
                {selectedRoute === route.id ? "Selected Route" : `Select ${route.name}`}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Route Summary */}
      {selectedRoute && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-blue-900">
                  {routes.find((r) => r.id === selectedRoute)?.name} Selected
                </h4>
                <p className="text-sm text-blue-700">Ready to start navigation with real-time safety updates</p>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">Start Navigation</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
