"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CheckCircle, Trophy } from "lucide-react"
import ReactMarkdown from "react-markdown"

interface Quiz {
  question: string
  options: string[]
  correctAnswer: number
}

interface Article {
  id: string
  title: string
  readTime: string
  category: string
  content: string
  quiz: Quiz[]
}

interface ArticleReaderProps {
  article: Article
  onBack: () => void
  userData: {
    name: string
    email: string
    age: string
    joinDate: string
    points: number
    subscription: "free" | "plus" | "educational"
  }
  setUserData: (userData: any) => void
}

export default function ArticleReader({
  article,
  onBack,
  setUserData,
}: ArticleReaderProps) {
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [hasFinishedReading, setHasFinishedReading] = useState(false)

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...quizAnswers]
    newAnswers[questionIndex] = answerIndex
    setQuizAnswers(newAnswers)
  }

  const handleCheckAnswers = () => {
    if (quizAnswers.length !== article.quiz.length) {
      alert("Please answer all questions before checking your answers!")
      return
    }

    setShowResults(true)

    // Calculate score and award points
    const correctAnswers = article.quiz.filter(
      (question, index) => quizAnswers[index] === question.correctAnswer,
    ).length

    if (correctAnswers === article.quiz.length) {
      // Award 100 points for perfect score
      setUserData((prev: any) => ({
        ...prev,
        points: prev.points + 100,
      }))
    }
  }

  const handleFinishReading = () => {
    setHasFinishedReading(true)
    // Award additional points for finishing reading
    if (!hasFinishedReading) {
      setUserData((prev: any) => ({
        ...prev,
        points: prev.points + 50,
      }))
    }
  }

  const correctAnswers = article.quiz.filter(
    (question, index) => quizAnswers[index] === question.correctAnswer,
  ).length

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← Back to All Articles
        </Button>
        <div className="flex items-center space-x-4">
          <Badge variant="secondary">{article.category}</Badge>
          <span className="text-sm text-gray-500">{article.readTime}</span>
        </div>
      </div>

      {/* Article Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{article.title}</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-3xl font-bold mb-4 text-gray-900">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-2xl font-semibold mb-3 mt-6 text-gray-800">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-semibold mb-2 mt-4 text-gray-800">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="mb-4 text-gray-700 leading-relaxed">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="mb-4 space-y-2">{children}</ul>
              ),
              li: ({ children }) => (
                <li className="text-gray-700">{children}</li>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-gray-900">
                  {children}
                </strong>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  {children}
                </a>
              ),
            }}
          >
            {article.content}
          </ReactMarkdown>
        </CardContent>
      </Card>

      {/* Finish Reading Button */}
      <div className="text-center">
        <Button
          onClick={handleFinishReading}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
          disabled={hasFinishedReading}
        >
          {hasFinishedReading ? (
            <>
              <CheckCircle className="h-5 w-5 mr-2" />
              Reading Complete! (+50 points)
            </>
          ) : (
            "Finish Reading (+50 points)"
          )}
        </Button>
      </div>

      {/* Quiz Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="h-6 w-6 text-yellow-600" />
            <span>Test Your Knowledge</span>
            <Badge variant="secondary">+100 points for perfect score</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {article.quiz.map((question, questionIndex) => (
            <div key={questionIndex} className="space-y-3">
              <h3 className="font-semibold text-lg">
                {questionIndex + 1}. {question.question}
              </h3>
              <div className="space-y-2">
                {question.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    onClick={() =>
                      handleAnswerSelect(questionIndex, optionIndex)
                    }
                    className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                      quizAnswers[questionIndex] === optionIndex
                        ? showResults
                          ? optionIndex === question.correctAnswer
                            ? "border-green-500 bg-green-50 text-green-800"
                            : "border-red-500 bg-red-50 text-red-800"
                          : "border-blue-500 bg-blue-50"
                        : showResults && optionIndex === question.correctAnswer
                          ? "border-green-500 bg-green-50 text-green-800"
                          : "border-gray-200 hover:border-gray-300"
                    }`}
                    disabled={showResults}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {!showResults ? (
            <Button
              onClick={handleCheckAnswers}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
              disabled={quizAnswers.length !== article.quiz.length}
            >
              Check Answers
            </Button>
          ) : (
            <div className="text-center space-y-4">
              <div className="p-4 rounded-lg bg-gray-50">
                <h3 className="text-xl font-semibold mb-2">
                  Quiz Results: {correctAnswers}/{article.quiz.length}
                </h3>
                {correctAnswers === article.quiz.length ? (
                  <div className="text-green-600">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                    <p className="font-semibold">Perfect Score! 🎉</p>
                    <p>You earned 100 bonus points!</p>
                  </div>
                ) : (
                  <div className="text-blue-600">
                    <p>Good effort! Keep learning to improve your score.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bottom Navigation */}
      <div className="text-center py-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="px-8 py-3 bg-transparent"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Articles
        </Button>
      </div>
    </div>
  )
}
