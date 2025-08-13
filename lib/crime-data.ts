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

  // Maharashtra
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
  {
    state: "Maharashtra",
    city: "Pune",
    year: 2016,
    totalCrimes: 2234,
    crimeTypes: {
      theft: 978,
      assault: 356,
      robbery: 178,
      burglary: 145,
      kidnapping: 98,
      cyberCrime: 201,
      domesticViolence: 167,
      drugOffenses: 111,
    },
    crimeRate: 543.2,
    safetyScore: 6.1,
  },
  {
    state: "Maharashtra",
    city: "Nagpur",
    year: 2016,
    totalCrimes: 1876,
    crimeTypes: {
      theft: 823,
      assault: 298,
      robbery: 145,
      burglary: 123,
      kidnapping: 87,
      cyberCrime: 156,
      domesticViolence: 134,
      drugOffenses: 110,
    },
    crimeRate: 498.7,
    safetyScore: 6.4,
  },

  // Karnataka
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
  {
    state: "Karnataka",
    city: "Mysore",
    year: 2016,
    totalCrimes: 1234,
    crimeTypes: {
      theft: 545,
      assault: 189,
      robbery: 98,
      burglary: 87,
      kidnapping: 56,
      cyberCrime: 112,
      domesticViolence: 89,
      drugOffenses: 58,
    },
    crimeRate: 387.6,
    safetyScore: 7.1,
  },

  // Tamil Nadu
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
  {
    state: "Tamil Nadu",
    city: "Coimbatore",
    year: 2016,
    totalCrimes: 1456,
    crimeTypes: {
      theft: 634,
      assault: 223,
      robbery: 109,
      burglary: 98,
      kidnapping: 67,
      cyberCrime: 134,
      domesticViolence: 112,
      drugOffenses: 79,
    },
    crimeRate: 398.4,
    safetyScore: 7.0,
  },

  // West Bengal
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
  {
    state: "West Bengal",
    city: "Howrah",
    year: 2016,
    totalCrimes: 1567,
    crimeTypes: {
      theft: 689,
      assault: 256,
      robbery: 134,
      burglary: 112,
      kidnapping: 78,
      cyberCrime: 98,
      domesticViolence: 123,
      drugOffenses: 77,
    },
    crimeRate: 512.3,
    safetyScore: 6.2,
  },

  // Uttar Pradesh
  {
    state: "Uttar Pradesh",
    city: "Lucknow",
    year: 2016,
    totalCrimes: 2987,
    crimeTypes: {
      theft: 1312,
      assault: 489,
      robbery: 245,
      burglary: 198,
      kidnapping: 134,
      cyberCrime: 178,
      domesticViolence: 267,
      drugOffenses: 164,
    },
    crimeRate: 687.4,
    safetyScore: 5.1,
  },
  {
    state: "Uttar Pradesh",
    city: "Kanpur",
    year: 2016,
    totalCrimes: 2456,
    crimeTypes: {
      theft: 1089,
      assault: 398,
      robbery: 198,
      burglary: 167,
      kidnapping: 112,
      cyberCrime: 145,
      domesticViolence: 223,
      drugOffenses: 124,
    },
    crimeRate: 598.2,
    safetyScore: 5.6,
  },

  // Rajasthan
  {
    state: "Rajasthan",
    city: "Jaipur",
    year: 2016,
    totalCrimes: 2134,
    crimeTypes: {
      theft: 945,
      assault: 345,
      robbery: 167,
      burglary: 145,
      kidnapping: 98,
      cyberCrime: 156,
      domesticViolence: 189,
      drugOffenses: 89,
    },
    crimeRate: 523.6,
    safetyScore: 6.3,
  },
  {
    state: "Rajasthan",
    city: "Jodhpur",
    year: 2016,
    totalCrimes: 1456,
    crimeTypes: {
      theft: 634,
      assault: 234,
      robbery: 112,
      burglary: 98,
      kidnapping: 67,
      cyberCrime: 109,
      domesticViolence: 134,
      drugOffenses: 68,
    },
    crimeRate: 445.2,
    safetyScore: 6.8,
  },

  // Gujarat
  {
    state: "Gujarat",
    city: "Ahmedabad",
    year: 2016,
    totalCrimes: 1987,
    crimeTypes: {
      theft: 867,
      assault: 312,
      robbery: 145,
      burglary: 123,
      kidnapping: 87,
      cyberCrime: 167,
      domesticViolence: 178,
      drugOffenses: 108,
    },
    crimeRate: 456.3,
    safetyScore: 6.7,
  },
  {
    state: "Gujarat",
    city: "Surat",
    year: 2016,
    totalCrimes: 1567,
    crimeTypes: {
      theft: 689,
      assault: 245,
      robbery: 112,
      burglary: 98,
      kidnapping: 67,
      cyberCrime: 134,
      domesticViolence: 145,
      drugOffenses: 77,
    },
    crimeRate: 378.9,
    safetyScore: 7.2,
  },

  // Madhya Pradesh
  {
    state: "Madhya Pradesh",
    city: "Bhopal",
    year: 2016,
    totalCrimes: 2234,
    crimeTypes: {
      theft: 978,
      assault: 367,
      robbery: 178,
      burglary: 156,
      kidnapping: 112,
      cyberCrime: 134,
      domesticViolence: 201,
      drugOffenses: 108,
    },
    crimeRate: 587.6,
    safetyScore: 5.9,
  },
  {
    state: "Madhya Pradesh",
    city: "Indore",
    year: 2016,
    totalCrimes: 1876,
    crimeTypes: {
      theft: 823,
      assault: 298,
      robbery: 145,
      burglary: 123,
      kidnapping: 89,
      cyberCrime: 112,
      domesticViolence: 167,
      drugOffenses: 119,
    },
    crimeRate: 498.7,
    safetyScore: 6.4,
  },

  // Bihar
  {
    state: "Bihar",
    city: "Patna",
    year: 2016,
    totalCrimes: 2567,
    crimeTypes: {
      theft: 1123,
      assault: 445,
      robbery: 223,
      burglary: 189,
      kidnapping: 134,
      cyberCrime: 98,
      domesticViolence: 234,
      drugOffenses: 121,
    },
    crimeRate: 634.5,
    safetyScore: 5.3,
  },

  // Odisha
  {
    state: "Odisha",
    city: "Bhubaneswar",
    year: 2016,
    totalCrimes: 1456,
    crimeTypes: {
      theft: 634,
      assault: 234,
      robbery: 112,
      burglary: 98,
      kidnapping: 67,
      cyberCrime: 123,
      domesticViolence: 134,
      drugOffenses: 54,
    },
    crimeRate: 398.7,
    safetyScore: 6.9,
  },

  // Kerala
  {
    state: "Kerala",
    city: "Thiruvananthapuram",
    year: 2016,
    totalCrimes: 1234,
    crimeTypes: {
      theft: 534,
      assault: 189,
      robbery: 89,
      burglary: 78,
      kidnapping: 54,
      cyberCrime: 112,
      domesticViolence: 123,
      drugOffenses: 55,
    },
    crimeRate: 356.8,
    safetyScore: 7.4,
  },
  {
    state: "Kerala",
    city: "Kochi",
    year: 2016,
    totalCrimes: 1456,
    crimeTypes: {
      theft: 634,
      assault: 223,
      robbery: 109,
      burglary: 89,
      kidnapping: 67,
      cyberCrime: 134,
      domesticViolence: 145,
      drugOffenses: 55,
    },
    crimeRate: 398.4,
    safetyScore: 7.1,
  },

  // Assam
  {
    state: "Assam",
    city: "Guwahati",
    year: 2016,
    totalCrimes: 1678,
    crimeTypes: {
      theft: 734,
      assault: 267,
      robbery: 123,
      burglary: 112,
      kidnapping: 89,
      cyberCrime: 98,
      domesticViolence: 167,
      drugOffenses: 88,
    },
    crimeRate: 467.2,
    safetyScore: 6.5,
  },

  // Jharkhand
  {
    state: "Jharkhand",
    city: "Ranchi",
    year: 2016,
    totalCrimes: 1876,
    crimeTypes: {
      theft: 823,
      assault: 312,
      robbery: 145,
      burglary: 134,
      kidnapping: 98,
      cyberCrime: 89,
      domesticViolence: 189,
      drugOffenses: 86,
    },
    crimeRate: 523.4,
    safetyScore: 6.1,
  },

  // Punjab
  {
    state: "Punjab",
    city: "Chandigarh",
    year: 2016,
    totalCrimes: 1345,
    crimeTypes: {
      theft: 589,
      assault: 201,
      robbery: 98,
      burglary: 87,
      kidnapping: 56,
      cyberCrime: 123,
      domesticViolence: 112,
      drugOffenses: 79,
    },
    crimeRate: 378.6,
    safetyScore: 7.3,
  },
  {
    state: "Punjab",
    city: "Ludhiana",
    year: 2016,
    totalCrimes: 1567,
    crimeTypes: {
      theft: 689,
      assault: 245,
      robbery: 112,
      burglary: 98,
      kidnapping: 67,
      cyberCrime: 134,
      domesticViolence: 145,
      drugOffenses: 77,
    },
    crimeRate: 434.2,
    safetyScore: 6.8,
  },

  // Haryana
  {
    state: "Haryana",
    city: "Gurgaon",
    year: 2016,
    totalCrimes: 1678,
    crimeTypes: {
      theft: 734,
      assault: 267,
      robbery: 123,
      burglary: 112,
      kidnapping: 89,
      cyberCrime: 145,
      domesticViolence: 134,
      drugOffenses: 74,
    },
    crimeRate: 456.7,
    safetyScore: 6.6,
  },

  // Himachal Pradesh
  {
    state: "Himachal Pradesh",
    city: "Shimla",
    year: 2016,
    totalCrimes: 876,
    crimeTypes: {
      theft: 378,
      assault: 134,
      robbery: 67,
      burglary: 56,
      kidnapping: 34,
      cyberCrime: 78,
      domesticViolence: 89,
      drugOffenses: 40,
    },
    crimeRate: 267.4,
    safetyScore: 7.8,
  },

  // Uttarakhand
  {
    state: "Uttarakhand",
    city: "Dehradun",
    year: 2016,
    totalCrimes: 1234,
    crimeTypes: {
      theft: 534,
      assault: 189,
      robbery: 89,
      burglary: 78,
      kidnapping: 54,
      cyberCrime: 112,
      domesticViolence: 123,
      drugOffenses: 55,
    },
    crimeRate: 356.8,
    safetyScore: 7.2,
  },

  // Chhattisgarh
  {
    state: "Chhattisgarh",
    city: "Raipur",
    year: 2016,
    totalCrimes: 1456,
    crimeTypes: {
      theft: 634,
      assault: 234,
      robbery: 112,
      burglary: 98,
      kidnapping: 67,
      cyberCrime: 89,
      domesticViolence: 156,
      drugOffenses: 66,
    },
    crimeRate: 423.7,
    safetyScore: 6.7,
  },

  // Telangana
  {
    state: "Telangana",
    city: "Hyderabad",
    year: 2016,
    totalCrimes: 2134,
    crimeTypes: {
      theft: 945,
      assault: 334,
      robbery: 167,
      burglary: 145,
      kidnapping: 98,
      cyberCrime: 201,
      domesticViolence: 156,
      drugOffenses: 88,
    },
    crimeRate: 534.2,
    safetyScore: 6.2,
  },

  // Andhra Pradesh
  {
    state: "Andhra Pradesh",
    city: "Visakhapatnam",
    year: 2016,
    totalCrimes: 1678,
    crimeTypes: {
      theft: 734,
      assault: 267,
      robbery: 123,
      burglary: 112,
      kidnapping: 89,
      cyberCrime: 134,
      domesticViolence: 145,
      drugOffenses: 74,
    },
    crimeRate: 456.7,
    safetyScore: 6.6,
  },

  // Goa
  {
    state: "Goa",
    city: "Panaji",
    year: 2016,
    totalCrimes: 567,
    crimeTypes: {
      theft: 245,
      assault: 89,
      robbery: 43,
      burglary: 34,
      kidnapping: 23,
      cyberCrime: 56,
      domesticViolence: 45,
      drugOffenses: 32,
    },
    crimeRate: 234.6,
    safetyScore: 8.1,
  },

  // Jammu and Kashmir
  {
    state: "Jammu and Kashmir",
    city: "Srinagar",
    year: 2016,
    totalCrimes: 1234,
    crimeTypes: {
      theft: 534,
      assault: 189,
      robbery: 89,
      burglary: 78,
      kidnapping: 54,
      cyberCrime: 67,
      domesticViolence: 156,
      drugOffenses: 67,
    },
    crimeRate: 398.7,
    safetyScore: 6.8,
  },

  // Arunachal Pradesh
  {
    state: "Arunachal Pradesh",
    city: "Itanagar",
    year: 2016,
    totalCrimes: 456,
    crimeTypes: {
      theft: 198,
      assault: 78,
      robbery: 34,
      burglary: 29,
      kidnapping: 18,
      cyberCrime: 32,
      domesticViolence: 45,
      drugOffenses: 22,
    },
    crimeRate: 187.3,
    safetyScore: 8.4,
  },

  // Manipur
  {
    state: "Manipur",
    city: "Imphal",
    year: 2016,
    totalCrimes: 678,
    crimeTypes: {
      theft: 289,
      assault: 112,
      robbery: 56,
      burglary: 45,
      kidnapping: 34,
      cyberCrime: 43,
      domesticViolence: 67,
      drugOffenses: 32,
    },
    crimeRate: 245.7,
    safetyScore: 7.9,
  },

  // Meghalaya
  {
    state: "Meghalaya",
    city: "Shillong",
    year: 2016,
    totalCrimes: 567,
    crimeTypes: {
      theft: 245,
      assault: 89,
      robbery: 43,
      burglary: 34,
      kidnapping: 23,
      cyberCrime: 56,
      domesticViolence: 54,
      drugOffenses: 23,
    },
    crimeRate: 212.8,
    safetyScore: 8.2,
  },

  // Mizoram
  {
    state: "Mizoram",
    city: "Aizawl",
    year: 2016,
    totalCrimes: 345,
    crimeTypes: {
      theft: 145,
      assault: 56,
      robbery: 23,
      burglary: 19,
      kidnapping: 12,
      cyberCrime: 34,
      domesticViolence: 38,
      drugOffenses: 18,
    },
    crimeRate: 167.4,
    safetyScore: 8.6,
  },

  // Nagaland
  {
    state: "Nagaland",
    city: "Kohima",
    year: 2016,
    totalCrimes: 423,
    crimeTypes: {
      theft: 178,
      assault: 67,
      robbery: 32,
      burglary: 26,
      kidnapping: 18,
      cyberCrime: 29,
      domesticViolence: 45,
      drugOffenses: 28,
    },
    crimeRate: 198.6,
    safetyScore: 8.3,
  },

  // Sikkim
  {
    state: "Sikkim",
    city: "Gangtok",
    year: 2016,
    totalCrimes: 234,
    crimeTypes: {
      theft: 98,
      assault: 34,
      robbery: 16,
      burglary: 14,
      kidnapping: 8,
      cyberCrime: 23,
      domesticViolence: 28,
      drugOffenses: 13,
    },
    crimeRate: 134.2,
    safetyScore: 8.8,
  },

  // Tripura
  {
    state: "Tripura",
    city: "Agartala",
    year: 2016,
    totalCrimes: 678,
    crimeTypes: {
      theft: 289,
      assault: 112,
      robbery: 56,
      burglary: 45,
      kidnapping: 34,
      cyberCrime: 43,
      domesticViolence: 67,
      drugOffenses: 32,
    },
    crimeRate: 234.6,
    safetyScore: 7.8,
  },

  // Andaman and Nicobar Islands
  {
    state: "Andaman and Nicobar Islands",
    city: "Port Blair",
    year: 2016,
    totalCrimes: 234,
    crimeTypes: {
      theft: 98,
      assault: 34,
      robbery: 16,
      burglary: 14,
      kidnapping: 8,
      cyberCrime: 23,
      domesticViolence: 28,
      drugOffenses: 13,
    },
    crimeRate: 156.8,
    safetyScore: 8.5,
  },

  // Chandigarh (UT)
  {
    state: "Chandigarh",
    city: "Chandigarh",
    year: 2016,
    totalCrimes: 789,
    crimeTypes: {
      theft: 334,
      assault: 123,
      robbery: 56,
      burglary: 45,
      kidnapping: 32,
      cyberCrime: 78,
      domesticViolence: 89,
      drugOffenses: 32,
    },
    crimeRate: 287.4,
    safetyScore: 7.6,
  },

  // Dadra and Nagar Haveli and Daman and Diu
  {
    state: "Dadra and Nagar Haveli and Daman and Diu",
    city: "Daman",
    year: 2016,
    totalCrimes: 156,
    crimeTypes: {
      theft: 67,
      assault: 23,
      robbery: 12,
      burglary: 9,
      kidnapping: 5,
      cyberCrime: 16,
      domesticViolence: 18,
      drugOffenses: 6,
    },
    crimeRate: 123.4,
    safetyScore: 8.9,
  },

  // Lakshadweep
  {
    state: "Lakshadweep",
    city: "Kavaratti",
    year: 2016,
    totalCrimes: 23,
    crimeTypes: {
      theft: 9,
      assault: 3,
      robbery: 2,
      burglary: 1,
      kidnapping: 1,
      cyberCrime: 2,
      domesticViolence: 3,
      drugOffenses: 2,
    },
    crimeRate: 45.6,
    safetyScore: 9.2,
  },

  // Puducherry
  {
    state: "Puducherry",
    city: "Puducherry",
    year: 2016,
    totalCrimes: 456,
    crimeTypes: {
      theft: 198,
      assault: 78,
      robbery: 34,
      burglary: 29,
      kidnapping: 18,
      cyberCrime: 32,
      domesticViolence: 45,
      drugOffenses: 22,
    },
    crimeRate: 234.5,
    safetyScore: 7.7,
  },

  // Ladakh
  {
    state: "Ladakh",
    city: "Leh",
    year: 2016,
    totalCrimes: 123,
    crimeTypes: {
      theft: 54,
      assault: 18,
      robbery: 9,
      burglary: 8,
      kidnapping: 4,
      cyberCrime: 12,
      domesticViolence: 13,
      drugOffenses: 5,
    },
    crimeRate: 89.4,
    safetyScore: 9.0,
  }
];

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
