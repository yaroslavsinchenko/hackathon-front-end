"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  BookOpen,
  Brain,
  Play,
  Gamepad2,
  CheckCircle,
} from "lucide-react"
import ArticlesSection from "./sections/articles-section"
import QuizzesSection from "./sections/quizzes-section"
import VideosSection from "./sections/videos-section"

interface UserData {
  name: string
  email: string
  age: string
  joinDate: string
  points: number
  subscription: "free" | "plus" | "educational"
}

interface DailyQuiz {
  question: string
  options: string[]
  correctAnswer: number
  points: number
}

interface HomeTabProps {
  userData: UserData
  setUserData: (userData: UserData | ((prev: UserData) => UserData)) => void
  quizAnswered: boolean
  setQuizAnswered: (quizAnswered: boolean) => void
}

export default function HomeTab({
  userData,
  setUserData,
  quizAnswered,
  setQuizAnswered,
}: HomeTabProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const [dailyQuiz] = useState<DailyQuiz>({
    question:
      "What is the recommended percentage of income to save each month?",
    options: ["5%", "10%", "20%", "50%"],
    correctAnswer: 2,
    points: 50,
  })

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    setQuizAnswered(true)
    if (answerIndex === dailyQuiz.correctAnswer) {
      localStorage.setItem("quizAnswered", "true")
      setUserData(prev => ({ ...prev, points: prev.points + dailyQuiz.points }))
    }
  }

  if (activeSection === "articles") {
    return (
      <ArticlesSection
        onBack={() => {
          setActiveSection(null)
          window.scrollTo(0, 0)
        }}
        userData={userData}
        setUserData={setUserData}
      />
    )
  }

  if (activeSection === "quizzes") {
    return (
      <QuizzesSection
        onBack={() => {
          setActiveSection(null)
          window.scrollTo(0, 0)
        }}
        setUserData={setUserData}
      />
    )
  }

  if (activeSection === "videos") {
    return (
      <VideosSection
        onBack={() => {
          setActiveSection(null)
          window.scrollTo(0, 0)
        }}
      />
    )
  }

  // Main home view
  return (
    <div className="space-y-6 pt-1">
      {/* Header with points */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Welcome back, {userData.name.split(" ")[0]}!
        </h1>
        <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-2 rounded-lg">
          <Star className="h-5 w-5 text-yellow-600" />
          <span className="font-semibold text-yellow-800">
            {userData.points}
          </span>
        </div>
      </div>

      {/* Daily Quiz */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-blue-600" />
            <span>Daily Challenge</span>
            <Badge variant="secondary">+{dailyQuiz.points} points</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!quizAnswered ? (
            <div className="space-y-4">
              <p className="text-lg">{dailyQuiz.question}</p>
              <div className="grid grid-cols-2 gap-3">
                {dailyQuiz.options.map((option, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="cursor-pointer p-4 h-auto text-left justify-start bg-transparent"
                    onClick={() => handleQuizAnswer(index)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center space-y-2">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
              <p className="text-lg font-semibold">
                {selectedAnswer === dailyQuiz.correctAnswer
                  ? "Correct! 🎉"
                  : "Good try! 💪"}
              </p>
              <p className="text-gray-600">
                {selectedAnswer === dailyQuiz.correctAnswer
                  ? `You earned ${dailyQuiz.points} points!`
                  : `The correct answer was: ${dailyQuiz.options[dailyQuiz.correctAnswer]}`}
              </p>
              <p className="text-sm text-gray-500">
                Come back tomorrow for a new challenge!
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Learning Sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card
          className="cursor-pointer hover:shadow-md hover:bg-accent transition-all py-2"
          onClick={() => {
            setActiveSection("articles")
            window.scrollTo(0, 0)
          }}
        >
          <CardContent className="p-6 text-center">
            <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold">Articles</h3>
            <p className="text-sm text-gray-500 mt-1">Read & Learn</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md hover:bg-accent transition-all py-2"
          onClick={() => {
            setActiveSection("quizzes")
            window.scrollTo(0, 0)
          }}
        >
          <CardContent className="p-6 text-center">
            <Brain className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold">Quizzes</h3>
            <p className="text-sm text-gray-500 mt-1">Test Knowledge</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md hover:bg-accent transition-all py-2"
          onClick={() => {
            setActiveSection("videos")
            window.scrollTo(0, 0)
          }}
        >
          <CardContent className="p-6 text-center">
            <Play className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold">Videos</h3>
            <p className="text-sm text-gray-500 mt-1">Watch & Learn</p>
          </CardContent>
        </Card>

        <Card className="relative cursor-not-allowed border-2 border-dashed border-gray-300 py-2">
          <div className="absolute top-2 right-2 z-10">
            <Badge
              variant="secondary"
              className="bg-yellow-100 text-yellow-800 text-xs"
            >
              Plus Only
            </Badge>
          </div>
          <CardContent className="p-6 text-center opacity-40">
            <Gamepad2 className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold">Games</h3>
            <p className="text-sm text-gray-500 mt-1">Interactive Learning</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
