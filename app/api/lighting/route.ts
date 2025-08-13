import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lng = searchParams.get("lng")

    if (!lat || !lng) {
      return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
    }

    // Create bounding box around the location (approximately 1km radius)
    const bbox = `${Number.parseFloat(lat) - 0.005},${Number.parseFloat(lng) - 0.005},${Number.parseFloat(lat) + 0.005},${Number.parseFloat(lng) + 0.005}`

    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["highway"="street_lamp"](${bbox});
        node["amenity"="lighting"](${bbox});
        node["lighting"](${bbox});
      );
      out geom;
    `

    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `data=${encodeURIComponent(overpassQuery)}`,
    })

    if (!response.ok) {
      throw new Error(`Overpass API error: ${response.status}`)
    }

    const data = await response.json()
    const streetLights = data.elements?.length || 0

    // Calculate lighting score based on density
    const lightingScore = Math.min(100, Math.max(0, streetLights * 10))
    const darkZones = Math.max(0, 10 - Math.floor(streetLights / 2))

    let visibility: "excellent" | "good" | "fair" | "poor"
    if (lightingScore >= 80) visibility = "excellent"
    else if (lightingScore >= 60) visibility = "good"
    else if (lightingScore >= 40) visibility = "fair"
    else visibility = "poor"

    return NextResponse.json({
      lightingScore,
      streetLights,
      darkZones,
      visibility,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching lighting data:", error)

    // Return fallback data instead of error
    return NextResponse.json({
      lightingScore: 50,
      streetLights: 0,
      darkZones: 5,
      visibility: "fair" as const,
      lastUpdated: new Date().toISOString(),
      error: "Unable to fetch real-time lighting data, using fallback values",
    })
  }
}
