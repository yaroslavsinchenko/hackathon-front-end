"use client"

import { JSX, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  ChevronRight,
  ChevronLeft,
  User,
  Heart,
  Target,
  Clock,
  TrendingUp,
} from "lucide-react"
import logoImage from "@/components/logo.png"

interface FormData {
  ageGroup: string
  interests: string[]
  learningGoal: string
  experienceLevel: string
  timeCommitment: string
  email: string
  name: string
  password: string
  confirmPassword: string
}

export default function RegistrationQuiz({
  onComplete,
}: {
  onComplete: () => void
}) {
  const [currentStep, setCurrentStep] = useState<number>(1)
  const [formData, setFormData] = useState<FormData>({
    ageGroup: "",
    interests: [],
    learningGoal: "",
    experienceLevel: "",
    timeCommitment: "",
    email: "",
    name: "",
    password: "",
    confirmPassword: "",
  })

  const totalSteps = 6
  const progress = (currentStep / totalSteps) * 100

  const handleNext = (): void => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = (): void => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleInterestChange = (interest: string, checked: boolean): void => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, interest],
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        interests: prev.interests.filter(item => item !== interest),
      }))
    }
  }

  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const isStepValid = (): boolean => {
    switch (currentStep) {
      case 1:
        return formData.ageGroup !== ""
      case 2:
        return formData.interests.length > 0
      case 3:
        return formData.learningGoal !== ""
      case 4:
        return formData.experienceLevel !== ""
      case 5:
        return formData.timeCommitment !== ""
      case 6:
        return (
          formData.email !== "" &&
          isValidEmail(formData.email) &&
          formData.password !== "" &&
          formData.confirmPassword !== "" &&
          formData.password === formData.confirmPassword
        )
      default:
        return false
    }
  }

  const renderStep = (): JSX.Element => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <User className="mx-auto h-12 w-12 text-blue-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                {"Let's get to know you!"}
              </h2>
              <p className="text-gray-600">What's your age group?</p>
            </div>
            <RadioGroup
              value={formData.ageGroup}
              onValueChange={value =>
                setFormData(prev => ({ ...prev, ageGroup: value }))
              }
            >
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
                <RadioGroupItem value="10-14" id="age1" />
                <Label htmlFor="age1" className="text-lg cursor-pointer flex-1">
                  10-14 years old 🌱
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
                <RadioGroupItem value="15-18" id="age2" />
                <Label htmlFor="age2" className="text-lg cursor-pointer flex-1">
                  15-18 years old 🚀
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
                <RadioGroupItem value="19-21" id="age3" />
                <Label htmlFor="age3" className="text-lg cursor-pointer flex-1">
                  19-21 years old 💼
                </Label>
              </div>
            </RadioGroup>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Heart className="mx-auto h-12 w-12 text-pink-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                What interests you most?
              </h2>
              <p className="text-gray-600">Choose all that apply!</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {[
                {
                  id: "banking",
                  label: "Banking Basics 🏦",
                  desc: "Understanding bank accounts",
                },
                {
                  id: "saving",
                  label: "Saving Money 💰",
                  desc: "Learn how to save effectively",
                },
                {
                  id: "budgeting",
                  label: "Budgeting 📊",
                  desc: "Manage your expenses",
                },
                {
                  id: "entrepreneurship",
                  label: "Starting a Business 🚀",
                  desc: "Build your own company",
                },
                {
                  id: "investing",
                  label: "Investing 📈",
                  desc: "Grow your money over time",
                },
                {
                  id: "crypto",
                  label: "Cryptocurrency 🪙",
                  desc: "Digital money basics",
                },
              ].map(interest => (
                <div
                  key={interest.id}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg border-2 border-gray-200 hover:border-pink-300 transition-colors"
                >
                  <Checkbox
                    id={interest.id}
                    checked={formData.interests.includes(interest.id)}
                    onCheckedChange={checked =>
                      handleInterestChange(interest.id, checked as boolean)
                    }
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor={interest.id}
                      className="text-lg cursor-pointer font-medium"
                    >
                      {interest.label}
                    </Label>
                    <p className="text-sm text-gray-500">{interest.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <Target className="mx-auto h-12 w-12 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                {"What's your main goal?"}
              </h2>
              <p className="text-gray-600">
                Pick your primary learning objective
              </p>
            </div>
            <RadioGroup
              value={formData.learningGoal}
              onValueChange={value =>
                setFormData(prev => ({ ...prev, learningGoal: value }))
              }
            >
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-green-300 transition-colors">
                <RadioGroupItem value="basics" id="goal1" />
                <Label
                  htmlFor="goal1"
                  className="text-lg cursor-pointer flex-1"
                >
                  Learn the basics 📚
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-green-300 transition-colors">
                <RadioGroupItem value="college-prep" id="goal2" />
                <Label
                  htmlFor="goal2"
                  className="text-lg cursor-pointer flex-1"
                >
                  Prepare for college expenses 🎓
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-green-300 transition-colors">
                <RadioGroupItem value="first-job" id="goal3" />
                <Label
                  htmlFor="goal3"
                  className="text-lg cursor-pointer flex-1"
                >
                  Get ready for my first job 💼
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-green-300 transition-colors">
                <RadioGroupItem value="side-hustle" id="goal4" />
                <Label
                  htmlFor="goal4"
                  className="text-lg cursor-pointer flex-1"
                >
                  Start a side hustle 🌟
                </Label>
              </div>
            </RadioGroup>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <TrendingUp className="mx-auto h-12 w-12 text-purple-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                {"What's your experience with finance world?"}
              </h2>
              <p className="text-gray-600">
                Be honest - we'll tailor the content for you!
              </p>
            </div>
            <RadioGroup
              value={formData.experienceLevel}
              onValueChange={value =>
                setFormData(prev => ({ ...prev, experienceLevel: value }))
              }
            >
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-purple-300 transition-colors">
                <RadioGroupItem value="beginner" id="exp1" />
                <Label htmlFor="exp1" className="text-lg cursor-pointer flex-1">
                  Complete beginner 🌱
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-purple-300 transition-colors">
                <RadioGroupItem value="some-knowledge" id="exp2" />
                <Label htmlFor="exp2" className="text-lg cursor-pointer flex-1">
                  I know a little bit 🌿
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-purple-300 transition-colors">
                <RadioGroupItem value="intermediate" id="exp3" />
                <Label htmlFor="exp3" className="text-lg cursor-pointer flex-1">
                  I have some experience 🌳
                </Label>
              </div>
            </RadioGroup>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <Clock className="mx-auto h-12 w-12 text-orange-500" />
              <h2 className="text-2xl font-bold text-gray-800">
                How much time can you commit?
              </h2>
              <p className="text-gray-600">
                {"We'll create a perfect learning schedule for you"}
              </p>
            </div>
            <RadioGroup
              value={formData.timeCommitment}
              onValueChange={value =>
                setFormData(prev => ({ ...prev, timeCommitment: value }))
              }
            >
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-orange-300 transition-colors">
                <RadioGroupItem value="5-min" id="time1" />
                <Label
                  htmlFor="time1"
                  className="text-lg cursor-pointer flex-1"
                >
                  5 minutes a day ⚡
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-orange-300 transition-colors">
                <RadioGroupItem value="15-min" id="time2" />
                <Label
                  htmlFor="time2"
                  className="text-lg cursor-pointer flex-1"
                >
                  15 minutes a day 🔥
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-orange-300 transition-colors">
                <RadioGroupItem value="30-min" id="time3" />
                <Label
                  htmlFor="time3"
                  className="text-lg cursor-pointer flex-1"
                >
                  30 minutes a day 💪
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border-2 border-gray-200 hover:border-orange-300 transition-colors">
                <RadioGroupItem value="1-hour" id="time4" />
                <Label
                  htmlFor="time4"
                  className="text-lg cursor-pointer flex-1"
                >
                  1 hour a day 🚀
                </Label>
              </div>
            </RadioGroup>
          </div>
        )

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Create your account
              </h2>
              <p className="text-gray-600">
                {"You're almost done! Just a few more details"}
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-gray-700"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={e => handleInputChange("name", e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={e => handleInputChange("email", e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={e => handleInputChange("password", e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium text-gray-700"
                >
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={e =>
                    handleInputChange("confirmPassword", e.target.value)
                  }
                  className="w-full"
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  🔒 Your information is secure and will be used to personalize
                  your learning experience.
                </p>
              </div>
            </div>
          </div>
        )

      default:
        return <div>Invalid step</div>
    }
  }

  return (
    <>
      <img
        src={logoImage}
        alt="logo"
        style={{
          width: 170,
          position: "absolute",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />
      <div
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 justify-center flex p-4 pt-21 pb-24"
        style={{ alignItems: "flex-start" }}
      >
        <Card className="w-full max-w-2xl shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium text-gray-500">
                Step {currentStep} of {totalSteps}
              </div>
              <div className="text-sm font-medium text-gray-500">
                {Math.round(progress)}% Complete
              </div>
            </div>
            <Progress value={progress} className="w-full h-2" />
          </CardHeader>
          <CardContent className="px-4 pb-6">
            {renderStep()}

            <div
              className={`flex ${currentStep === 1 ? "justify-end" : "justify-between"} mt-8`}
            >
              {currentStep !== 1 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="flex items-center space-x-1 bg-transparent"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Button>
              )}

              {currentStep === totalSteps ? (
                <Button
                  onClick={onComplete}
                  disabled={!isStepValid()}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <span>Create Account</span>
                  <span>🎉</span>
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="flex items-center space-x-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
