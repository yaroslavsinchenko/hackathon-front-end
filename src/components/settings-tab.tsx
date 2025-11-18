"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Calendar, Crown, LogOut } from "lucide-react"

interface UserData {
  name: string
  email: string
  age: string
  joinDate: string
  points: number
  subscription: "free" | "plus" | "educational"
}

interface SettingsTabProps {
  userData: UserData
  setUserData: (userData: UserData | ((prev: UserData) => UserData)) => void
}

export default function SettingsTab({
  userData,
  setUserData,
}: SettingsTabProps) {
  const handleLogout = () => {
    alert("Logged out successfully!")
    // Here you would handle actual logout logic
  }

  const handleSubscriptionClick = (plan: string) => {
    if (plan === "plus") {
      alert("Redirecting to Plus subscription upgrade...")
    } else if (plan === "educational") {
      alert("Opening contact form for Educational plan...")
    }
    // Here you would handle actual subscription logic
  }

  return (
    <div className="space-y-6 pt-2">
      <h2 className="text-2xl font-bold">Settings</h2>

      {/* User Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>Profile Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={userData.name}
                onChange={e =>
                  setUserData(prev => ({ ...prev, name: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age Group</Label>
              <select
                id="age"
                value={userData.age}
                onChange={e =>
                  setUserData(prev => ({ ...prev, age: e.target.value }))
                }
                className="flex h-9 w-full rounded-md border border-input bg-background px-2 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select age group</option>
                <option value="10-14">10-14 years old</option>
                <option selected value="15-18">
                  15-18 years old
                </option>
                <option value="19-21">19-21 years old</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={userData.email}
              onChange={e =>
                setUserData(prev => ({ ...prev, email: e.target.value }))
              }
            />
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>Joined {userData.joinDate}</span>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              onClick={() => {
                // Here you would implement actual save logic
                alert("Profile updated successfully!")
              }}
            >
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Crown className="h-5 w-5" />
            <span>Subscription</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            {/* Free Plan */}
            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors hover:border-gray-300 ${
                userData.subscription === "free"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200"
              }`}
              onClick={() =>
                userData.subscription !== "free" &&
                handleSubscriptionClick("free")
              }
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Free</h3>
                  <p className="text-sm text-gray-500">
                    All basic learning features
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">£0/month</p>
                  {userData.subscription === "free" && <Badge>Current</Badge>}
                </div>
              </div>
            </div>

            {/* Plus Plan */}
            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors hover:border-gray-300 ${
                userData.subscription === "plus"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200"
              }`}
              onClick={() =>
                userData.subscription !== "plus" &&
                handleSubscriptionClick("plus")
              }
            >
              <div className="flex justify-between items-center">
                <div className="pr-4">
                  <h3 className="font-semibold flex items-center space-x-1">
                    <span>Plus</span>
                    <Crown className="h-4 w-4 text-yellow-500" />
                  </h3>
                  <p className="text-sm text-gray-500">
                    Games & advanced content
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">£1.99/month</p>
                  {userData.subscription === "plus" && <Badge>Current</Badge>}
                </div>
              </div>
            </div>

            {/* Educational Plan */}
            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors hover:border-gray-300 ${
                userData.subscription === "educational"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200"
              }`}
              onClick={() =>
                userData.subscription !== "educational" &&
                handleSubscriptionClick("educational")
              }
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Educational</h3>
                  <p className="text-sm text-gray-500">
                    For educational institutions
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">Contact us</p>
                  {userData.subscription === "educational" && (
                    <Badge>Current</Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <div className="flex justify-center mt-10 pb-2 px-6">
        <Button
          style={{ maxWidth: 500 }}
          variant="warning"
          onClick={handleLogout}
          className="cursor-pointer w-full flex items-center space-x-2"
        >
          <LogOut className="h-4 w-4" />
          <span>Log Out</span>
        </Button>
      </div>
    </div>
  )
}
