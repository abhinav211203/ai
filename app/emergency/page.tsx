"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Phone, MapPin, Shield, Users, AlertTriangle, Clock, Share2, ArrowLeft, Plus, X } from "lucide-react"
import Link from "next/link"

interface EmergencyContact {
  id: string
  name: string
  phone: string
  relationship: string
}

export default function EmergencyPage() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationError, setLocationError] = useState<string>("")
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([])
  const [showAddContact, setShowAddContact] = useState(false)
  const [newContact, setNewContact] = useState({ name: "", phone: "", relationship: "" })
  const [alertSent, setAlertSent] = useState(false)
  const [callInProgress, setCallInProgress] = useState(false)
  const [callError, setCallError] = useState<string>("")

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          setLocationError("Unable to get your location. Please enable location services.")
        },
      )
    }

    // Load emergency contacts from localStorage
    const savedContacts = localStorage.getItem("emergencyContacts")
    if (savedContacts) {
      setEmergencyContacts(JSON.parse(savedContacts))
    }
  }, [])

  // For direct phone call (local)
  const handleEmergencyCall = (number: string) => {
    window.location.href = `tel:${number}`
  }

  // For Twilio-powered SOS call
  const handleSosTwilioCall = async () => {
    setCallError("");
    setCallInProgress(true);
    try {
      const res = await fetch("/api/twilio-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "+918291206081", // Emergency hotline
          from: "+17744867655", // Your Twilio verified number
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setCallError(data.error || "Call failed");
      }
    } catch (err: any) {
      setCallError(err.message || "Call failed");
    }
  };

  const shareLocation = async () => {
    if (!location) {
      alert("Location not available")
      return
    }

    const locationText = `Emergency! I need help. My location: https://maps.google.com/?q=${location.lat},${location.lng}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Emergency Location",
          text: locationText,
        })
      } catch (error) {
        // Fallback to copying to clipboard
        navigator.clipboard.writeText(locationText)
        alert("Location copied to clipboard")
      }
    } else {
      navigator.clipboard.writeText(locationText)
      alert("Location copied to clipboard")
    }
  }

  const sendEmergencyAlert = () => {
    // In a real app, this would send alerts to emergency contacts
    setAlertSent(true)
    setTimeout(() => setAlertSent(false), 5000)

    // Send to all emergency contacts
    emergencyContacts.forEach((contact) => {
      const message = `Emergency Alert! I need help. My location: ${location ? `https://maps.google.com/?q=${location.lat},${location.lng}` : "Location unavailable"}`
      // In a real app, this would use SMS API
      console.log(`Sending alert to ${contact.name}: ${message}`)
    })
  }

  const addEmergencyContact = () => {
    if (newContact.name && newContact.phone) {
      const contact: EmergencyContact = {
        id: Date.now().toString(),
        ...newContact,
      }
      const updatedContacts = [...emergencyContacts, contact]
      setEmergencyContacts(updatedContacts)
      localStorage.setItem("emergencyContacts", JSON.stringify(updatedContacts))
      setNewContact({ name: "", phone: "", relationship: "" })
      setShowAddContact(false)
    }
  }

  const removeContact = (id: string) => {
    const updatedContacts = emergencyContacts.filter((contact) => contact.id !== id)
    setEmergencyContacts(updatedContacts)
    localStorage.setItem("emergencyContacts", JSON.stringify(updatedContacts))
  }

  return (
    <div className="min-h-screen bg-red-50">
      {/* Call in Progress Popup */}
      {callInProgress && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 min-w-[300px] relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              onClick={() => { setCallInProgress(false); setCallError(""); }}
              title="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex flex-col items-center gap-3">
              <Phone className="h-8 w-8 text-orange-600 animate-pulse" />
              <div className="font-semibold text-lg">Call in Progress...</div>
              <div className="text-sm text-gray-600">Calling emergency hotline: +918291206081</div>
              {callError && <div className="text-red-600 text-sm mt-2">{callError}</div>}
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <header className="bg-red-600 text-white p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80">
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-6 w-6" />
              <span className="font-heading font-bold text-xl">Emergency SOS</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4" />
            <span>{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Emergency SOS Standalone Button */}
        <div className="mb-6 flex justify-center">
          <Button
            onClick={handleSosTwilioCall}
            className="bg-orange-600 hover:bg-orange-700 text-lg py-6 px-8 flex items-center gap-3 shadow-lg"
            size="lg"
          >
            <Shield className="h-6 w-6 mr-2" />
            Emergency SOS
          </Button>
        </div>
        {/* Emergency Alert */}
        {alertSent && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <Shield className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Emergency alert sent to your contacts and location shared!
            </AlertDescription>
          </Alert>
        )}

        {/* Location Status */}
        <Card className="mb-6 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-blue-800">
              <MapPin className="h-5 w-5" />
              Your Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            {location ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-600">
                  Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                </p>
                <Button onClick={shareLocation} className="bg-blue-600 hover:bg-blue-700" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Location
                </Button>
              </div>
            ) : (
              <p className="text-red-600 text-sm">{locationError || "Getting your location..."}</p>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Emergency Services */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <Phone className="h-5 w-5" />
                Emergency Services
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() => handleEmergencyCall("100")} //911 old
                className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
                size="lg"
              >
                <Phone className="h-6 w-6 mr-3" />
                Call 100
              </Button>
              {/* Emergency SOS button moved above location box */}
              <Button
                onClick={() => handleEmergencyCall("1091")}
                variant="outline"
                className="w-full border-red-300 text-red-700 hover:bg-red-50"
              >
                <Phone className="h-4 w-4 mr-2" />
                Women helpline (1091)
              </Button>
              <Button
                onClick={() => handleEmergencyCall("102")}
                variant="outline"
                className="w-full border-red-300 text-red-700 hover:bg-red-50"
              >
                <Phone className="h-4 w-4 mr-2" />
                Ambulance (102)
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-800">
                <Shield className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={sendEmergencyAlert}
                className="w-full bg-orange-600 hover:bg-orange-700 text-lg py-6"
                size="lg"
                disabled={emergencyContacts.length === 0}
              >
                <AlertTriangle className="h-6 w-6 mr-3" />
                Send Emergency Alert
              </Button>
              <Button
                onClick={shareLocation}
                variant="outline"
                className="w-full border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent"
                disabled={!location}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Share My Location
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent"
              >
                <Link href="/safety-map">
                  <Shield className="h-4 w-4 mr-2" />
                  Find Safe Route
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Contacts */}
        <Card className="mt-6 border-purple-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-purple-800">
                <Users className="h-5 w-5" />
                Emergency Contacts
              </CardTitle>
              <Button
                onClick={() => setShowAddContact(true)}
                size="sm"
                variant="outline"
                className="border-purple-300 text-purple-700 hover:bg-purple-50"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Contact
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {emergencyContacts.length === 0 ? (
              <p className="text-slate-500 text-center py-4">
                No emergency contacts added yet. Add contacts to enable emergency alerts.
              </p>
            ) : (
              <div className="space-y-3">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div>
                      <p className="font-medium">{contact.name}</p>
                      <p className="text-sm text-slate-600">{contact.phone}</p>
                      {contact.relationship && <p className="text-xs text-slate-500">{contact.relationship}</p>}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleEmergencyCall(contact.phone)}
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        <Phone className="h-3 w-3" />
                      </Button>
                      <Button
                        onClick={() => removeContact(contact.id)}
                        size="sm"
                        variant="outline"
                        className="border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Contact Form */}
            {showAddContact && (
              <div className="mt-4 p-4 border border-purple-200 rounded-lg bg-purple-50">
                <h4 className="font-medium mb-3">Add Emergency Contact</h4>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={newContact.name}
                      onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                      placeholder="Contact name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={newContact.phone}
                      onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                      placeholder="Phone number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="relationship">Relationship</Label>
                    <Input
                      id="relationship"
                      value={newContact.relationship}
                      onChange={(e) => setNewContact({ ...newContact, relationship: e.target.value })}
                      placeholder="e.g., Family, Friend, Colleague"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={addEmergencyContact} size="sm" className="bg-purple-600 hover:bg-purple-700">
                      Add Contact
                    </Button>
                    <Button onClick={() => setShowAddContact(false)} size="sm" variant="outline">
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Safety Tips */}
        <Card className="mt-6 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Shield className="h-5 w-5" />
              Emergency Safety Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Stay calm and assess your surroundings</li>
              <li>• Move to a well-lit, populated area if possible</li>
              <li>• Keep your phone charged and location services enabled</li>
              <li>• Share your location with trusted contacts regularly</li>
              <li>• Trust your instincts - if something feels wrong, seek help</li>
              <li>• Use the AI Safety Map to find the safest route to your destination</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
