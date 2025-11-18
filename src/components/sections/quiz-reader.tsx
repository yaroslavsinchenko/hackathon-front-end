"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowLeft } from "lucide-react"

interface QuizQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface Quiz {
  id: string
  title: string
  description: string
  difficulty: string
  questions: number
  points: number
  category: string
  passingScore: number
  quiz: QuizQuestion[]
}

interface QuizReaderProps {
  quiz: Quiz
  onBack: () => void
  setUserData: (userData: any) => void
}

export default function QuizReader({ quiz, onBack, setUserData }: QuizReaderProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [hasPassedQuiz, setHasPassedQuiz] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResults) return

    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Quiz completed, show results
      setShowResults(true)
      window.scrollTo(0, 0)
      calculateResults()
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResults = () => {
    const correctAnswers = quiz.quiz.filter(
      (question, index) => selectedAnswers[index] === question.correctAnswer
    ).length

    const passed = correctAnswers >= quiz.passingScore
    setHasPassedQuiz(passed)

    if (passed) {
      // Award full points for passing
      setUserData((prev: any) => {
        const newPoints = prev.points + quiz.points;
        return {
          ...prev,
          points: newPoints
        };
      })
    }
  }

  const handleRetakeQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers([])
    window.scrollTo(0, 0)
    setShowResults(false)
    setHasPassedQuiz(false)
  }

  const correctAnswers = quiz.quiz.filter((question, index) => selectedAnswers[index] === question.correctAnswer).length

  const progress = ((currentQuestion + 1) / quiz.quiz.length) * 100

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={onBack}>
            ← Back to All Quizzes
          </Button>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">{quiz.category}</Badge>
            <Badge
              variant={
                quiz.difficulty === "Beginner"
                  ? "default"
                  : quiz.difficulty === "Intermediate"
                    ? "secondary"
                    : "destructive"
              }
            >
              {quiz.difficulty}
            </Badge>
          </div>
        </div>

        {/* Results Card */}
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4">
              {hasPassedQuiz ? (
                <Trophy className="h-16 w-16 text-yellow-500" />
              ) : (
                <XCircle className="h-16 w-16 text-red-500" />
              )}
            </div>
            <CardTitle className="text-3xl">{hasPassedQuiz ? "Congratulations! 🎉" : "Keep Learning! 📚"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold">
                {correctAnswers}/{quiz.quiz.length}
              </div>
              <div className="space-y-2">
                <p className="text-xl">
                  {hasPassedQuiz
                    ? `Perfect! You scored ${correctAnswers} out of ${quiz.quiz.length} questions correctly!`
                    : `You scored ${correctAnswers} out of ${quiz.quiz.length} questions correctly.`}
                </p>
                <p className="text-gray-600">
                  {hasPassedQuiz
                    ? `You earned ${quiz.points} points!`
                    : `You need ${quiz.passingScore} correct answers to pass. You earned ${Math.floor((correctAnswers / quiz.quiz.length) * quiz.points * 0.5)} points for your attempt.`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
                <div className="text-sm text-green-800">Correct Answers</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{quiz.quiz.length - correctAnswers}</div>
                <div className="text-sm text-red-800">Incorrect Answers</div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              {!hasPassedQuiz && (
                <Button onClick={handleRetakeQuiz} className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake Quiz
                </Button>
              )}
              <Button variant="outline" onClick={onBack} className="px-8 bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Quizzes
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Review Answers */}
        <Card className="py-2">
          <CardHeader>
            <CardTitle>Review Your Answers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {quiz.quiz.map((question, index) => (
              <div key={index} className="space-y-3 p-4 border rounded-lg">
                <h3 className="font-semibold text-lg">
                  {index + 1}. {question.question}
                </h3>
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className={`p-3 rounded-lg border-2 ${
                        optionIndex === question.correctAnswer
                          ? "border-green-500 bg-green-50 text-green-800"
                          : selectedAnswers[index] === optionIndex
                            ? "border-red-500 bg-red-50 text-red-800"
                            : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {optionIndex === question.correctAnswer && <CheckCircle className="h-4 w-4 text-green-600" />}
                        {selectedAnswers[index] === optionIndex && optionIndex !== question.correctAnswer && (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                        <span>{option}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Explanation:</strong> {question.explanation}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQuizQuestion = quiz.quiz[currentQuestion]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← Back to All Quizzes
        </Button>
        <div className="flex items-center space-x-4">
          <Badge variant="secondary">{quiz.category}</Badge>
          <Badge
            variant={
              quiz.difficulty === "Beginner"
                ? "default"
                : quiz.difficulty === "Intermediate"
                  ? "secondary"
                  : "destructive"
            }
          >
            {quiz.difficulty}
          </Badge>
        </div>
      </div>

      {/* Quiz Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{quiz.title}</CardTitle>
          <p className="text-gray-600">{quiz.description}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{quiz.questions} questions</span>
            <span>•</span>
            <span>{quiz.points} points available</span>
          </div>
        </CardHeader>
      </Card>

      {/* Progress */}
      <Card>
        <CardContent className="p-4 py-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Question {currentQuestion + 1} of {quiz.quiz.length}
            </span>
            <span className="text-sm text-gray-500">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="w-full" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">
            {currentQuestion + 1}. {currentQuizQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {currentQuizQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border-2 mb-2.5 transition-colors ${
                  selectedAnswers[currentQuestion] === index
                    ? "border-blue-500 bg-blue-50 text-blue-800"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      selectedAnswers[currentQuestion] === index ? "border-blue-500 bg-blue-500" : "border-gray-300"
                    }`}
                  >
                    {selectedAnswers[currentQuestion] === index && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-6">
            <Button variant="outline" onClick={handlePreviousQuestion} disabled={currentQuestion === 0}>
              Previous
            </Button>
            <Button
              onClick={handleNextQuestion}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {currentQuestion === quiz.quiz.length - 1 ? "Finish Quiz" : "Next Question"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
