import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, MapPin, Zap, Users, AlertTriangle, Navigation, Phone, Clock } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="font-heading font-bold text-xl">AI Street Safety Map</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-slate-600 hover:text-blue-600 transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-slate-600 hover:text-blue-600 transition-colors">
              How It Works
            </Link>
            <Link href="#impact" className="text-slate-600 hover:text-blue-600 transition-colors">
              Impact
            </Link>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/safety-map">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-slate-900">
            Find the Safest Route in <span className="text-blue-600">Real-Time</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Navigate Safely, Arrive Securely. Revolutionizing urban navigation by prioritizing personal safety with
            AI-powered route analysis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3" asChild>
              <Link href="/safety-map">Start Safe Navigation</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
              asChild
            >
              <Link href="/emergency">Emergency SOS</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12 text-slate-900">
            The Urban Safety Challenge Today
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Rising Crime Rates</h3>
                <p className="text-slate-600">
                  Over 20 million violent crimes reported annually in the US alone (FBI, 2024), creating pervasive urban
                  anxieties.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Zap className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Environmental Risks</h3>
                <p className="text-slate-600">
                  Poor lighting and adverse weather conditions significantly increase street crime and accident risks.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Navigation className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Outdated Navigation</h3>
                <p className="text-slate-600">
                  Traditional navigation apps prioritize speed and efficiency, neglecting personal safety as a critical
                  factor.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="features" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 text-slate-900">
              Introducing AI Street Safety Map
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              The AI Street Safety Map is a groundbreaking application designed to transform urban navigation. By
              integrating diverse data streams and leveraging advanced AI, it provides unparalleled personal safety
              guidance.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6">
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Real-Time Data Fusion</h3>
                <p className="text-slate-600">
                  Combines live crime data APIs with real-time lighting and current weather conditions.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="pt-6">
                <Shield className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Dynamic Safety Scores</h3>
                <p className="text-slate-600">
                  Advanced AI algorithms generate a dynamic "Safety Score" for every potential path.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="pt-6">
                <Clock className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Continuous Updates</h3>
                <p className="text-slate-600">
                  Information continuously updates as conditions change, ensuring you always have the most current
                  safety guidance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12 text-slate-900">
            How It Works: Data Fusion & AI Intelligence
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2">Crime Data</h3>
                <p className="text-slate-600 text-sm">
                  Sourced from police reports and community alerts, updated hourly.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Zap className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2">Lighting Data</h3>
                <p className="text-slate-600 text-sm">
                  From municipal sensors and satellite imagery, detecting dark zones.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <MapPin className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2">Weather Data</h3>
                <p className="text-slate-600 text-sm">
                  Integrated from national meteorological services to flag hazards.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2">AI Analysis</h3>
                <p className="text-slate-600 text-sm">
                  Analyzes and weights factors to score routes on safety, not just distance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 text-slate-900">
              The Twist: Alternative Safe Routes + Emergency Contacts
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We go beyond just telling you the safest route; we empower you with choices and critical support.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6">
              <CardContent className="pt-6">
                <Navigation className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Multiple Safe Options</h3>
                <p className="text-slate-600">
                  Suggests alternative routes that balance safety with travel time, providing flexibility.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="pt-6">
                <Phone className="h-10 w-10 text-red-500 mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Integrated SOS</h3>
                <p className="text-slate-600">
                  Seamlessly integrates local emergency contacts and quick-access SOS features directly into the app.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="pt-6">
                <Users className="h-10 w-10 text-green-500 mb-4" />
                <h3 className="font-heading font-bold text-xl mb-3">Personalized Choices</h3>
                <p className="text-slate-600">
                  Users can choose routes tailored to their comfort level, urgency, and personal preferences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section id="impact" className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12">
            Real-World Impact: Case Study Snapshot
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <div className="text-5xl font-heading font-bold mb-2">35%</div>
              <h3 className="text-xl font-heading font-bold mb-2">Reduced Safety Concerns</h3>
              <p className="text-blue-100">
                In our pilot program in Chicago, users reported a 35% reduction in safety concerns on AI-recommended
                routes.
              </p>
            </div>
            <div>
              <div className="text-5xl font-heading font-bold mb-2">12%</div>
              <h3 className="text-xl font-heading font-bold mb-2">Improved Response Times</h3>
              <p className="text-blue-100">
                Emergency response times improved by 12% due to seamlessly integrated contact information.
              </p>
            </div>
            <div>
              <div className="text-5xl font-heading font-bold mb-2">+</div>
              <h3 className="text-xl font-heading font-bold mb-2">Increased Confidence</h3>
              <p className="text-blue-100">
                Community feedback highlighted a significant increase in confidence, especially when walking at night.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 text-slate-900">
            Join Us in Making Every Step Safer
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            The AI Street Safety Map is more than just a navigation tool; it's a commitment to transforming urban
            navigation into a personal safety guardian.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3" asChild>
              <Link href="/safety-map">Start Your Safe Journey</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 border-red-500 text-red-500 hover:bg-red-50 bg-transparent"
              asChild
            >
              <Link href="/emergency">Emergency SOS</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Shield className="h-6 w-6" />
              <span className="font-heading font-bold">AI Street Safety Map</span>
            </div>
            <p className="text-slate-400 text-center md:text-right">
              Your safest route starts here. Empowering safer urban navigation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
