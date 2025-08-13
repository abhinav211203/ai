import { type NextRequest, NextResponse } from "next/server"
import { getCrimeDataByLocation, getCrimeAnalysis } from "@/lib/crime-data"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get("city")
    const state = searchParams.get("state")

    if (!city) {
      return NextResponse.json({ error: "City parameter is required" }, { status: 400 })
    }

    // Get crime data from local dataset
    const crimeData = getCrimeDataByLocation(city, state || undefined)

    if (!crimeData) {
      return NextResponse.json(
        {
          error: "Crime data not available for this location",
          message:
            "This location is not covered in the current dataset. Data available for major Indian cities like Delhi, Mumbai, Bangalore, Chennai, and Kolkata.",
        },
        { status: 404 },
      )
    }

    // Generate analysis
    const analysis = getCrimeAnalysis(crimeData)

    return NextResponse.json({
      location: {
        city: crimeData.city,
        state: crimeData.state,
      },
      year: crimeData.year,
      crimeData: {
        totalCrimes: analysis.totalCrimes,
        crimeRate: analysis.crimeRate,
        safetyScore: analysis.safetyScore,
        riskLevel: analysis.riskLevel,
        crimeTypes: crimeData.crimeTypes,
        mostCommonCrime: {
          type: analysis.mostCommonCrime,
          count: analysis.mostCommonCrimeCount,
        },
      },
      recommendations: analysis.recommendations,
      dataSource: "Indian Crime Dataset (2016) - Open Government Data",
    })
  } catch (error) {
    console.error("Crime API Error:", error)
    return NextResponse.json({ error: "Failed to fetch crime data" }, { status: 500 })
  }
}
