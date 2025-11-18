"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Home, MessageCircle, Settings } from "lucide-react"
import HomeTab from "@/components/home-tab"
import ChatTab from "@/components/chat-tab"
import SettingsTab from "@/components/settings-tab"

interface UserData {
  name: string
  email: string
  age: string
  joinDate: string
  points: number
  subscription: "free" | "plus" | "educational"
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"home" | "chat" | "settings">(
    "home",
  )
  const [userData, setUserData] = useState<UserData>({
    name: "Alex",
    email: "alex@gmail.com",
    age: "15-18",
    joinDate: "July 2025",
    points: localStorage.getItem("quizAnswered") === 'true' ? 50 : 0,
    subscription: "free",
  })
  // Check localStorage for quizAnswered status, default to false if not found
  const [quizAnswered, setQuizAnswered] = useState(() => {
    const saved = localStorage.getItem("quizAnswered")
    return saved === "true"
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="pb-36 px-4 py-5 max-w-4xl mx-auto">
        {activeTab === "home" && (
          <HomeTab
            userData={userData}
            setUserData={setUserData}
            quizAnswered={quizAnswered}
            setQuizAnswered={setQuizAnswered}
          />
        )}
        {activeTab === "chat" && <ChatTab />}
        {activeTab === "settings" && (
          <SettingsTab userData={userData} setUserData={setUserData} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-5"
        style={{ zIndex: 9999 }}
      >
        <div className="flex justify-around">
          <Button
            variant="ghost"
            className={`flex-1 flex  flex-col items-center space-y-0 h-auto py-2 cursor-pointer ${
              activeTab === "home"
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
            style={{ borderRadius: 0 }}
            onClick={() => {
              setActiveTab("home")
              window.scrollTo(0, 0)
            }}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button
            variant="ghost"
            className={`flex-1 flex flex-col items-center space-y-0 h-auto py-2 cursor-pointer ${
              activeTab === "chat"
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
            style={{ borderRadius: 0 }}
            onClick={() => {
              setActiveTab("chat")
              window.scrollTo(0, 0)
            }}
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-xs">AI Chat</span>
          </Button>
          <Button
            variant="ghost"
            className={`flex-1 flex flex-col items-center space-y-0 h-auto py-2 cursor-pointer ${
              activeTab === "settings"
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
            style={{ borderRadius: 0 }}
            onClick={() => {
              setActiveTab("settings")
              window.scrollTo(0, 0)
            }}
          >
            <Settings className="h-5 w-5" />
            <span className="text-xs">Settings</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
