"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import ArticleReader from "../articles-reader.tsx"
import articlesData from "../../data/articles.json"

interface ArticlesSectionProps {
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

export default function ArticlesSection({
  onBack,
  userData,
  setUserData,
}: ArticlesSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<any>(null)

  const handleArticleClick = (article: any) => {
    setSelectedArticle(article)
    window.scrollTo(0, 0)
  }

  const handleBackToArticles = () => {
    setSelectedArticle(null)
    window.scrollTo(0, 0)
  }

  if (selectedArticle) {
    return (
      <ArticleReader
        article={selectedArticle}
        onBack={handleBackToArticles}
        userData={userData}
        setUserData={setUserData}
      />
    )
  }

  return (
    <div className="space-y-4 pt-1">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-2xl font-bold">Articles</h2>
        <Button variant="ghost" onClick={onBack}>
          Back to Home
        </Button>
      </div>
      <div className="grid gap-4">
        {articlesData.articles.map(article => (
          <Card
            key={article.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleArticleClick(article)}
          >
            <CardContent className="px-4 py-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg pr-4">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {article.readTime}
                  </p>
                </div>
                <Badge variant="secondary">{article.category}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
