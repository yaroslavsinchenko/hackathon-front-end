"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import QuizReader from "./quiz-reader"
import quizzesData from "../../data/quizzes.json"

interface QuizzesSectionProps {
  onBack: () => void
  setUserData: (userData: any) => void
}

export default function QuizzesSection({ onBack, setUserData }: QuizzesSectionProps) {
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null)

  const handleQuizClick = (quiz: any) => {
    setSelectedQuiz(quiz)
    window.scrollTo(0, 0)
  }

  const handleBackToQuizzes = () => {
    setSelectedQuiz(null)
    window.scrollTo(0, 0)
  }

  if (selectedQuiz) {
    return <QuizReader quiz={selectedQuiz} onBack={handleBackToQuizzes} setUserData={setUserData} />
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "Advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4 pt-1">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Quizzes</h2>
        <Button variant="ghost" onClick={onBack}>
          Back to Home
        </Button>
      </div>
      <div className="grid gap-4">
        {quizzesData.quizzes.map((quiz) => (
          <Card
            key={quiz.id}
            className="hover:shadow-md transition-shadow cursor-pointer py-2"
            onClick={() => handleQuizClick(quiz)}
          >
            <CardContent className="py-2">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg mb-2">{quiz.title}</h3>

                <div className="flex items-center space-x-3">
                  <Badge className={getDifficultyColor(quiz.difficulty)}>{quiz.difficulty}</Badge>
                  <div className="flex items-center space-x-1 text-yellow-600">
                    <Star className="h-4 w-4" />
                    <span className="font-medium">{quiz.points}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600">{quiz.description}</p>

                <div className="text-sm text-gray-500">
                  {quiz.questions} questions • {quiz.category}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
