"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Search,
  Shield,
  AlertTriangle,
  Cloud,
  Sun,
  CloudRain,
  Zap,
  Navigation,
  ArrowLeft,
  Loader2,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"
import AISafetyAnalysis from "@/components/ai-safety-analysis"
import RouteVisualization from "@/components/route-visualization"

interface LocationData {
  address: string
  lat: number
  lng: number
  city: string
  state: string
}

interface CrimeData {
  location: {
    city: string
    state: string
  }
  year: number
  crimeData: {
    totalCrimes: number
    crimeRate: number
    safetyScore: number
    riskLevel: "Low" | "Medium" | "High" | "Very High"
    crimeTypes: {
      theft: number
      assault: number
      robbery: number
      burglary: number
      kidnapping: number
      cyberCrime: number
      domesticViolence: number
      drugOffenses: number
    }
    mostCommonCrime: {
      type: string
      count: number
    }
  }
  recommendations: string[]
  dataSource: string
  error?: string
  message?: string
}

interface LightingData {
  lightingScore: number
  streetLights: number
  darkZones: number
  visibility: "excellent" | "good" | "fair" | "poor"
  lastUpdated: string
}

interface WeatherData {
  temperature: number
  condition: string
  visibility: string
  precipitation: number
  windSpeed: number
  weatherScore: number
  humidity: number
  feelsLike: number
}

const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes
const API_TIMEOUT = 8000 // 8 seconds
const locationCache = new Map()
const safetyDataCache = new Map()

const fetchWithTimeout = async (url: string, options: RequestInit = {}, timeout = API_TIMEOUT) => {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)
    throw error
  }
}

export default function SafetyMapPage() {
  const [locationInput, setLocationInput] = useState("")
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null)
  const [crimeData, setCrimeData] = useState<CrimeData | null>(null)
  const [lightingData, setLightingData] = useState<LightingData | null>(null)
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showAIAnalysis, setShowAIAnalysis] = useState(false)
  const [selectedRoute, setSelectedRoute] = useState(null)

  const fetchCrimeData = async (city: string, state: string): Promise<CrimeData> => {
    try {
      const response = await fetch(`/api/crime?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}`)

      if (!response.ok) {
        const errorData = await response.json()
        return {
          location: { city, state },
          year: 2016,
          crimeData: {
            totalCrimes: 0,
            crimeRate: 0,
            safetyScore: 50,
            riskLevel: "Medium",
            crimeTypes: {
              theft: 0,
              assault: 0,
              robbery: 0,
              burglary: 0,
              kidnapping: 0,
              cyberCrime: 0,
              domesticViolence: 0,
              drugOffenses: 0,
            },
            mostCommonCrime: { type: "Unknown", count: 0 },
          },
          recommendations: [],
          dataSource: "Crime data not available",
          error: errorData.error,
          message: errorData.message,
        }
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching crime data:", error)
      return {
        location: { city, state },
        year: 2016,
        crimeData: {
          totalCrimes: 0,
          crimeRate: 0,
          safetyScore: 50,
          riskLevel: "Medium",
          crimeTypes: {
            theft: 0,
            assault: 0,
            robbery: 0,
            burglary: 0,
            kidnapping: 0,
            cyberCrime: 0,
            domesticViolence: 0,
            drugOffenses: 0,
          },
          mostCommonCrime: { type: "Unknown", count: 0 },
        },
        recommendations: [],
        dataSource: "Error fetching crime data",
        error: "Network error",
      }
    }
  }

  const fetchLightingData = async (lat: number, lng: number): Promise<LightingData> => {
    try {
      const response = await fetch(`/api/lighting?lat=${lat}&lng=${lng}`)

      if (!response.ok) {
        throw new Error("Failed to fetch lighting data")
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching lighting data:", error)
      return {
        lightingScore: 50,
        streetLights: 0,
        darkZones: 5,
        visibility: "fair",
        lastUpdated: new Date().toISOString(),
      }
    }
  }

  const fetchWeatherData = async (location: string): Promise<WeatherData> => {
    try {
      // Note: You need to add your API key from indianapi.in
      const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY

      if (!API_KEY) {
        throw new Error("Weather API key not configured")
      }

      // Try global weather first
      const response = await fetch(
        `https://weather.indianapi.in/global/current?location=${encodeURIComponent(location)}`,
        {
          headers: {
            "x-api-key": API_KEY,
          },
        },
      )

      if (!response.ok) {
        throw new Error("Failed to fetch weather data")
      }

      const data = await response.json()

      // Calculate weather safety score based on conditions
      let weatherScore = 100
      if (data.condition?.toLowerCase().includes("rain")) weatherScore -= 30
      if (data.condition?.toLowerCase().includes("storm")) weatherScore -= 50
      if (data.wind_speed > 15) weatherScore -= 20
      if (data.visibility && data.visibility < 5) weatherScore -= 25

      weatherScore = Math.max(0, weatherScore)

      return {
        temperature: data.temperature || 0,
        condition: data.condition || "Unknown",
        visibility: data.visibility ? `${data.visibility} km` : "Unknown",
        precipitation: 0, // Not provided in current weather
        windSpeed: data.wind_speed || 0,
        weatherScore,
        humidity: data.humidity || 0,
        feelsLike: data.feels_like || data.temperature || 0,
      }
    } catch (error) {
      console.error("Error fetching weather data:", error)
      return {
        temperature: 0,
        condition: "Weather API not configured",
        visibility: "Unknown",
        precipitation: 0,
        windSpeed: 0,
        weatherScore: 50,
        humidity: 0,
        feelsLike: 0,
      }
    }
  }

  const getCurrentLocation = () => {
    setLoading(true)
    setError("")

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords

          try {
            // Use reverse geocoding service
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
            )

            if (!response.ok) {
              throw new Error("Failed to get location details")
            }

            const locationData = await response.json()

            const location: LocationData = {
              address: locationData.locality || locationData.city || "Unknown location",
              lat: latitude,
              lng: longitude,
              city: locationData.city || locationData.locality || "Unknown",
              state: locationData.principalSubdivision || "Unknown",
            }

            setCurrentLocation(location)
            await fetchSafetyData(location)
          } catch (error) {
            console.error("Error getting location details:", error)
            // Fallback with coordinates only
            const location: LocationData = {
              address: `Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
              lat: latitude,
              lng: longitude,
              city: "Unknown",
              state: "Unknown",
            }
            setCurrentLocation(location)
            await fetchSafetyData(location)
          }
        },
        (error) => {
          setError("Unable to get your location. Please enable location services or enter an address manually.")
          setLoading(false)
        },
      )
    } else {
      setError("Geolocation is not supported by this browser.")
      setLoading(false)
    }
  }

  const searchLocation = async () => {
    if (!locationInput.trim()) return

    setLoading(true)
    setError("")

    try {
      // Check cache first
      const cacheKey = locationInput.toLowerCase().trim()
      const cached = locationCache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        setCurrentLocation(cached.data)
        await fetchSafetyData(cached.data)
        return
      }

      let location: LocationData | null = null

      // Try coordinate parsing first (fastest)
      const coordMatch = locationInput.match(/^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/)
      if (coordMatch) {
        const lat = Number.parseFloat(coordMatch[1])
        const lng = Number.parseFloat(coordMatch[2])

        if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
          location = {
            address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
            lat,
            lng,
            city: "Unknown",
            state: "Unknown",
          }
        }
      }

      // If not coordinates, try both geocoding services in parallel
      if (!location) {
        const geocodingPromises = [
          // Nominatim
          fetchWithTimeout(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationInput)}&limit=1&addressdetails=1`,
            {
              headers: { "User-Agent": "AI-Street-Safety-Map/1.0" },
            },
            5000,
          )
            .then((response) => {
              if (response.ok) return response.json()
              throw new Error("Nominatim failed")
            })
            .catch(() => null),

          // BigDataCloud
          fetchWithTimeout(
            `https://api.bigdatacloud.net/data/geocode-forward-client?query=${encodeURIComponent(locationInput)}&localityLanguage=en`,
            {},
            5000,
          )
            .then((response) => {
              if (response.ok) return response.json()
              throw new Error("BigDataCloud failed")
            })
            .catch(() => null),
        ]

        const [nominatimData, bigDataData] = await Promise.all(geocodingPromises)

        // Use first successful result
        if (nominatimData && nominatimData.length > 0) {
          const result = nominatimData[0]
          location = {
            address: result.display_name || locationInput,
            lat: Number.parseFloat(result.lat),
            lng: Number.parseFloat(result.lon),
            city: result.address?.city || result.address?.town || result.address?.village || "Unknown",
            state: result.address?.state || result.address?.region || "Unknown",
          }
        } else if (bigDataData && bigDataData.results && bigDataData.results.length > 0) {
          const result = bigDataData.results[0]
          location = {
            address: locationInput,
            lat: result.latitude,
            lng: result.longitude,
            city: result.city || result.locality || "Unknown",
            state: result.principalSubdivision || "Unknown",
          }
        }
      }

      if (!location) {
        throw new Error("Location not found. Try using a more specific address or coordinates (lat,lng format).")
      }

      // Cache the result
      locationCache.set(cacheKey, {
        data: location,
        timestamp: Date.now(),
      })

      setCurrentLocation(location)
      await fetchSafetyData(location)
    } catch (error) {
      console.error("Error searching location:", error)
      setError(
        error.message ||
          "Unable to find the specified location. Please try a different address or use coordinates in lat,lng format.",
      )
      setLoading(false)
    }
  }

  const fetchSafetyData = async (location: LocationData) => {
    try {
      // Check cache first
      const cacheKey = `${location.lat},${location.lng}`
      const cached = safetyDataCache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        setCrimeData(cached.crime)
        setLightingData(cached.lighting)
        setWeatherData(cached.weather)
        setLoading(false)
        return
      }

      const fetchCrimeDataFast = async () => {
        try {
          const response = await fetchWithTimeout(
            `/api/crime?city=${encodeURIComponent(location.city)}&state=${encodeURIComponent(location.state)}`,
            {},
            5000,
          )
          return response.ok ? await response.json() : null
        } catch {
          return null
        }
      }

      const fetchLightingDataFast = async () => {
        try {
          const response = await fetchWithTimeout(`/api/lighting?lat=${location.lat}&lng=${location.lng}`, {}, 5000)
          return response.ok ? await response.json() : null
        } catch {
          return null
        }
      }

      const fetchWeatherDataFast = async () => {
        try {
          const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY
          if (!API_KEY) throw new Error("No API key")

          const response = await fetchWithTimeout(
            `https://weather.indianapi.in/global/current?location=${encodeURIComponent(`${location.lat},${location.lng}`)}`,
            { headers: { "x-api-key": API_KEY } },
            5000,
          )

          if (response.ok) {
            const data = await response.json()
            let weatherScore = 100
            if (data.condition?.toLowerCase().includes("rain")) weatherScore -= 30
            if (data.condition?.toLowerCase().includes("storm")) weatherScore -= 50
            if (data.wind_speed > 15) weatherScore -= 20
            if (data.visibility && data.visibility < 5) weatherScore -= 25
            weatherScore = Math.max(0, weatherScore)

            return {
              temperature: data.temperature || 0,
              condition: data.condition || "Unknown",
              visibility: data.visibility ? `${data.visibility} km` : "Unknown",
              precipitation: 0,
              windSpeed: data.wind_speed || 0,
              weatherScore,
              humidity: data.humidity || 0,
              feelsLike: data.feels_like || data.temperature || 0,
            }
          }
          return null
        } catch {
          return null
        }
      }

      const [crimeResult, lightingResult, weatherResult] = await Promise.all([
        fetchCrimeDataFast(),
        fetchLightingDataFast(),
        fetchWeatherDataFast(),
      ])

      const finalCrimeData = crimeResult || {
        location: { city: location.city, state: location.state },
        year: 2016,
        crimeData: {
          totalCrimes: 0,
          crimeRate: 0,
          safetyScore: 5,
          riskLevel: "Medium" as const,
          crimeTypes: {
            theft: 0,
            assault: 0,
            robbery: 0,
            burglary: 0,
            kidnapping: 0,
            cyberCrime: 0,
            domesticViolence: 0,
            drugOffenses: 0,
          },
          mostCommonCrime: { type: "Unknown", count: 0 },
        },
        recommendations: [],
        dataSource: "Data temporarily unavailable",
        error: "Network timeout",
      }

      const finalLightingData = lightingResult || {
        lightingScore: 50,
        streetLights: 0,
        darkZones: 5,
        visibility: "fair" as const,
        lastUpdated: new Date().toISOString(),
      }

      const finalWeatherData = weatherResult || {
        temperature: 0,
        condition: "Weather data unavailable",
        visibility: "Unknown",
        precipitation: 0,
        windSpeed: 0,
        weatherScore: 50,
        humidity: 0,
        feelsLike: 0,
      }

      // Cache the results
      safetyDataCache.set(cacheKey, {
        crime: finalCrimeData,
        lighting: finalLightingData,
        weather: finalWeatherData,
        timestamp: Date.now(),
      })

      setCrimeData(finalCrimeData)
      setLightingData(finalLightingData)
      setWeatherData(finalWeatherData)
    } catch (error) {
      console.error("Error fetching safety data:", error)
      setError("Failed to fetch safety data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const refreshData = () => {
    if (currentLocation) {
      setLoading(true)
      fetchSafetyData(currentLocation)
    }
  }

  const getSafetyColor = (score: number) => {
    if (score >= 70) return "text-green-600 bg-green-50 border-green-200"
    if (score >= 40) return "text-yellow-600 bg-yellow-50 border-yellow-200"
    return "text-red-600 bg-red-50 border-red-200"
  }

  const getWeatherIcon = (condition: string) => {
    if (condition.toLowerCase().includes("rain")) return <CloudRain className="h-5 w-5" />
    if (condition.toLowerCase().includes("cloud")) return <Cloud className="h-5 w-5" />
    return <Sun className="h-5 w-5" />
  }

  const handleGetAIRecommendations = () => {
    setShowAIAnalysis(true)
  }

  const handleRouteSelect = (route) => {
    setSelectedRoute(route)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80">
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-blue-600" />
              <span className="font-heading font-bold text-xl">Safety Map</span>
            </div>
          </div>
          <Button asChild variant="outline" className="border-red-500 text-red-500 hover:bg-red-50 bg-transparent">
            <Link href="/emergency">Emergency SOS</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Location Input */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Enter Your Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <Label htmlFor="location" className="sr-only">
                  Location
                </Label>
                <Input
                  id="location"
                  placeholder="Enter address, city, or landmark..."
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && searchLocation()}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={searchLocation} disabled={loading || !locationInput.trim()}>
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
                <Button onClick={getCurrentLocation} variant="outline" disabled={loading}>
                  <MapPin className="h-4 w-4 mr-2" />
                  Use GPS
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {loading && (
          <Card className="mb-6">
            <CardContent className="py-8 text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
              <p className="text-slate-600">Analyzing safety data for your location...</p>
            </CardContent>
          </Card>
        )}

        {/* Current Location Display */}
        {currentLocation && !loading && (
          <Card className="mb-6 border-blue-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-blue-800">
                  <MapPin className="h-5 w-5" />
                  Current Location
                </CardTitle>
                <Button onClick={refreshData} size="sm" variant="outline" disabled={loading}>
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{currentLocation.address}</p>
              <p className="text-sm text-slate-600">
                {currentLocation.city}, {currentLocation.state}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Coordinates: {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Safety Data */}
        {currentLocation && crimeData && lightingData && weatherData && !loading && (
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="crime">Crime Data</TabsTrigger>
              <TabsTrigger value="lighting">Lighting</TabsTrigger>
              <TabsTrigger value="weather">Weather</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className={`border-2 ${getSafetyColor(crimeData.crimeData.safetyScore * 10)}`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Shield className="h-4 w-4" />
                      Crime Safety
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">
                      {Math.round(crimeData.crimeData.safetyScore * 10)}/100
                    </div>
                    <Badge
                      variant={crimeData.crimeData.riskLevel === "Low" ? "default" : "destructive"}
                      className="text-xs"
                    >
                      {crimeData.crimeData.riskLevel.toUpperCase()} RISK
                    </Badge>
                    <p className="text-xs text-slate-500 mt-2">{crimeData.dataSource}</p>
                  </CardContent>
                </Card>

                {/* Existing lighting card */}
                <Card className={`border-2 ${getSafetyColor(lightingData.lightingScore)}`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Zap className="h-4 w-4" />
                      Lighting Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">{lightingData.lightingScore}/100</div>
                    <Badge variant="outline" className="text-xs">
                      {lightingData.visibility.toUpperCase()}
                    </Badge>
                    <p className="text-xs text-slate-500 mt-2">OpenStreetMap data</p>
                  </CardContent>
                </Card>

                {/* Existing weather card */}
                <Card className={`border-2 ${getSafetyColor(weatherData.weatherScore)}`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      {getWeatherIcon(weatherData.condition)}
                      Weather Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-2">{weatherData.weatherScore}/100</div>
                    <Badge variant="outline" className="text-xs">
                      {weatherData.condition.toUpperCase()}
                    </Badge>
                    <p className="text-xs text-slate-500 mt-2">Indian Weather API</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Safety Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Overall Safety Score</span>
                      <span className="font-bold text-lg">
                        {Math.round(
                          (crimeData.crimeData.safetyScore * 10 +
                            lightingData.lightingScore +
                            weatherData.weatherScore) /
                            3,
                        )}
                        /100
                      </span>
                    </div>
                    <div className="text-sm text-slate-600">
                      Based on Indian Crime Dataset (2016), real-time lighting data from OpenStreetMap, and weather
                      conditions.
                    </div>
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      size="lg"
                      onClick={handleGetAIRecommendations}
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Get AI Route Recommendations
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="crime" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-red-600" />
                    Crime Data Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {crimeData.error ? (
                    <Alert className="border-yellow-200 bg-yellow-50">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <AlertDescription className="text-yellow-800">
                        <strong>Crime Data Not Available:</strong> {crimeData.message}
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-3 bg-slate-50 rounded-lg">
                          <div className="text-2xl font-bold text-red-600">{crimeData.crimeData.totalCrimes}</div>
                          <div className="text-sm text-slate-600">Total Crimes ({crimeData.year})</div>
                        </div>
                        <div className="text-center p-3 bg-slate-50 rounded-lg">
                          <div className="text-2xl font-bold text-orange-600">{crimeData.crimeData.crimeRate}</div>
                          <div className="text-sm text-slate-600">Crime Rate</div>
                        </div>
                        <div className="text-center p-3 bg-slate-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">{crimeData.crimeData.safetyScore}/10</div>
                          <div className="text-sm text-slate-600">Safety Score</div>
                        </div>
                        <div className="text-center p-3 bg-slate-50 rounded-lg">
                          <div className="text-lg font-bold text-purple-600">{crimeData.crimeData.riskLevel}</div>
                          <div className="text-sm text-slate-600">Risk Level</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Crime Types Breakdown</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {Object.entries(crimeData.crimeData.crimeTypes).map(([type, count]) => (
                            <div key={type} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                              <span className="text-sm capitalize">{type.replace(/([A-Z])/g, " $1").trim()}</span>
                              <span className="font-medium">{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Most Common Crime</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">{crimeData.crimeData.mostCommonCrime.type}</Badge>
                          <span className="text-sm text-slate-600">
                            {crimeData.crimeData.mostCommonCrime.count} incidents
                          </span>
                        </div>
                      </div>

                      {crimeData.recommendations.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2">Safety Recommendations</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                            {crimeData.recommendations.map((rec, index) => (
                              <li key={index}>{rec}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="text-xs text-slate-500">
                        Data source: {crimeData.dataSource}
                        <br />
                        Location: {crimeData.location.city}, {crimeData.location.state}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Existing lighting tab */}
            <TabsContent value="lighting" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    Lighting Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{lightingData.streetLights}</div>
                        <div className="text-sm text-slate-600">Street Lights</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-2xl font-bold text-red-600">{lightingData.darkZones}</div>
                        <div className="text-sm text-slate-600">Dark Zones</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Lighting Score</span>
                      <span className={`font-bold text-lg ${getSafetyColor(lightingData.lightingScore).split(" ")[0]}`}>
                        {lightingData.lightingScore}/100
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Visibility Rating</span>
                      <Badge variant="outline">{lightingData.visibility.toUpperCase()}</Badge>
                    </div>
                    <div className="text-xs text-slate-500">
                      Data source: OpenStreetMap via Overpass API
                      <br />
                      Last updated: {new Date(lightingData.lastUpdated).toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Existing weather tab */}
            <TabsContent value="weather" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {getWeatherIcon(weatherData.condition)}
                    Weather Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{weatherData.temperature}°C</div>
                        <div className="text-sm text-slate-600">Temperature</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{weatherData.windSpeed} km/h</div>
                        <div className="text-sm text-slate-600">Wind Speed</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span>Condition</span>
                        <Badge variant="outline">{weatherData.condition}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Feels Like</span>
                        <span className="font-medium">{weatherData.feelsLike}°C</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Humidity</span>
                        <span className="font-medium">{weatherData.humidity}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Visibility</span>
                        <span className="font-medium">{weatherData.visibility}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Weather Safety Score</span>
                        <span className={`font-bold text-lg ${getSafetyColor(weatherData.weatherScore).split(" ")[0]}`}>
                          {weatherData.weatherScore}/100
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">Data source: Indian Weather API (indianapi.in)</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {/* Existing AI analysis and route visualization */}
        {showAIAnalysis && currentLocation && crimeData && lightingData && weatherData && (
          <div className="space-y-6 mt-6">
            <AISafetyAnalysis
              location={currentLocation.address}
              safetyData={{
                crime: {
                  level:
                    crimeData.crimeData.riskLevel === "Low"
                      ? "Low"
                      : crimeData.crimeData.riskLevel === "Medium"
                        ? "Medium"
                        : "High",
                  incidents: crimeData.crimeData.totalCrimes,
                  types: Object.keys(crimeData.crimeData.crimeTypes),
                  trend: "stable",
                },
                lighting: {
                  quality: lightingData.visibility,
                  coverage: lightingData.lightingScore,
                  darkSpots: lightingData.darkZones,
                },
                weather: {
                  condition: weatherData.condition,
                  visibility: weatherData.visibility,
                  temperature: weatherData.temperature,
                  alerts: weatherData.condition.toLowerCase().includes("rain") ? ["Rain Advisory"] : [],
                },
              }}
            />

            <RouteVisualization
              origin={currentLocation.address}
              destination="Your destination"
              onRouteSelect={handleRouteSelect}
            />
          </div>
        )}
      </div>
    </div>
  )
}
