export interface CrimeData {
  state: string
  city: string
  year: number
  totalCrimes: number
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
  crimeRate: number // per 100,000 population
  safetyScore: number // 1-10 scale
}

export const crimeDataset: CrimeData[] = [
  // Delhi
  {
    state: "Delhi",
    city: "New Delhi",
    year: 2016,
    totalCrimes: 2847,
    crimeTypes: {
      theft: 1245,
      assault: 456,
      robbery: 234,
      burglary: 189,
      kidnapping: 123,
      cyberCrime: 234,
      domesticViolence: 189,
      drugOffenses: 177,
    },
    crimeRate: 892.3,
    safetyScore: 4.2,
  },
  {
    state: "Delhi",
    city: "South Delhi",
    year: 2016,
    totalCrimes: 1923,
    crimeTypes: {
      theft: 834,
      assault: 298,
      robbery: 156,
      burglary: 134,
      kidnapping: 89,
      cyberCrime: 178,
      domesticViolence: 123,
      drugOffenses: 111,
    },
    crimeRate: 623.4,
    safetyScore: 5.8,
  },
  // Mumbai
  {
    state: "Maharashtra",
    city: "Mumbai",
    year: 2016,
    totalCrimes: 3456,
    crimeTypes: {
      theft: 1567,
      assault: 567,
      robbery: 289,
      burglary: 234,
      kidnapping: 145,
      cyberCrime: 289,
      domesticViolence: 234,
      drugOffenses: 131,
    },
    crimeRate: 756.8,
    safetyScore: 4.8,
  },
  // Bangalore
  {
    state: "Karnataka",
    city: "Bangalore",
    year: 2016,
    totalCrimes: 2134,
    crimeTypes: {
      theft: 923,
      assault: 334,
      robbery: 167,
      burglary: 145,
      kidnapping: 98,
      cyberCrime: 201,
      domesticViolence: 156,
      drugOffenses: 110,
    },
    crimeRate: 534.2,
    safetyScore: 6.2,
  },
  // Chennai
  {
    state: "Tamil Nadu",
    city: "Chennai",
    year: 2016,
    totalCrimes: 1876,
    crimeTypes: {
      theft: 812,
      assault: 289,
      robbery: 134,
      burglary: 123,
      kidnapping: 87,
      cyberCrime: 167,
      domesticViolence: 145,
      drugOffenses: 119,
    },
    crimeRate: 467.3,
    safetyScore: 6.8,
  },
  // Kolkata
  {
    state: "West Bengal",
    city: "Kolkata",
    year: 2016,
    totalCrimes: 2234,
    crimeTypes: {
      theft: 1001,
      assault: 378,
      robbery: 189,
      burglary: 167,
      kidnapping: 112,
      cyberCrime: 145,
      domesticViolence: 134,
      drugOffenses: 108,
    },
    crimeRate: 598.7,
    safetyScore: 5.4,
  },
]

export function getCrimeDataByLocation(city: string, state?: string): CrimeData | null {
  // Search for exact city match first
  let crimeData = crimeDataset.find((data) => data.city.toLowerCase().includes(city.toLowerCase()))

  // If state is provided, try to match both city and state
  if (state && !crimeData) {
    crimeData = crimeDataset.find((data) => data.state.toLowerCase().includes(state.toLowerCase()))
  }

  // If no exact match, find closest match by city name
  if (!crimeData) {
    crimeData = crimeDataset.find(
      (data) =>
        city.toLowerCase().includes(data.city.toLowerCase()) || data.city.toLowerCase().includes(city.toLowerCase()),
    )
  }

  return crimeData || null
}

export function getCrimeAnalysis(crimeData: CrimeData) {
  const totalCrimes = crimeData.totalCrimes
  const crimeTypes = crimeData.crimeTypes

  // Find most common crime type
  const mostCommonCrime = Object.entries(crimeTypes).reduce((a, b) =>
    crimeTypes[a[0] as keyof typeof crimeTypes] > crimeTypes[b[0] as keyof typeof crimeTypes] ? a : b,
  )

  // Calculate risk level
  let riskLevel: "Low" | "Medium" | "High" | "Very High"
  if (crimeData.safetyScore >= 7) riskLevel = "Low"
  else if (crimeData.safetyScore >= 5) riskLevel = "Medium"
  else if (crimeData.safetyScore >= 3) riskLevel = "High"
  else riskLevel = "Very High"

  return {
    totalCrimes,
    crimeRate: crimeData.crimeRate,
    safetyScore: crimeData.safetyScore,
    riskLevel,
    mostCommonCrime: mostCommonCrime[0],
    mostCommonCrimeCount: mostCommonCrime[1],
    recommendations: generateSafetyRecommendations(crimeData),
  }
}

function generateSafetyRecommendations(crimeData: CrimeData): string[] {
  const recommendations: string[] = []
  const crimeTypes = crimeData.crimeTypes

  if (crimeTypes.theft > crimeTypes.assault) {
    recommendations.push("Keep valuables secure and avoid displaying expensive items")
    recommendations.push("Use well-lit, populated routes when possible")
  }

  if (crimeTypes.robbery > 100) {
    recommendations.push("Avoid carrying large amounts of cash")
    recommendations.push("Stay in groups when walking at night")
  }

  if (crimeTypes.cyberCrime > 150) {
    recommendations.push("Be cautious of public Wi-Fi networks")
    recommendations.push("Verify online transactions carefully")
  }

  if (crimeData.safetyScore < 5) {
    recommendations.push("Consider alternative routes during late hours")
    recommendations.push("Share your location with trusted contacts")
  }

  return recommendations
}
