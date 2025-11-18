import RegistrationQuiz from "@/components/registration-quiz.tsx"
import { useState, useEffect } from "react"
import Dashboard from "./components/dashboard.tsx"

export const App = () => {
  // Check localStorage for isRegistered status, default to false if not found
  const [isRegistered, setIsRegistered] = useState(() => {
    const saved = localStorage.getItem("isRegistered")
    return saved === "true"
  })

  // Save isRegistered status to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("isRegistered", isRegistered.toString())
  }, [isRegistered])

  const handleRegistrationComplete = () => {
    setIsRegistered(true)
    window.scrollTo(0, 0)
  }

  if (isRegistered) {
    return <Dashboard />
  }

  return <RegistrationQuiz onComplete={handleRegistrationComplete} />
}