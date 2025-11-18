"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Play, Crown } from "lucide-react"

interface Video {
  id: string
  title: string
  duration: string
  views: string
  thumbnail: string
  videoId?: string
  channel?: string
  hasVideo: boolean
  isPlusOnly?: boolean
}

interface VideosSectionProps {
  onBack: () => void
}

export default function VideosSection({ onBack }: VideosSectionProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const videos: Video[] = [
    {
      id: "1",
      title: "Budgeting for Kids",
      duration: "1:25",
      views: "2.1K",
      thumbnail: "💰",
      videoId: "fGgC1b6mJIo",
      channel: "Pinal County Federal Credit Union",
      hasVideo: true,
    },
    {
      id: "2",
      title: "Cash Course: What Are Savings?",
      duration: "5:09",
      views: "8.7K",
      thumbnail: "🏦",
      videoId: "hfkw4StGYyg",
      channel: "PragerU Kids",
      hasVideo: true,
    },
    {
      id: "3",
      title: "What is Bitcoin? Explained in 3 Minutes",
      duration: "3:12",
      views: "15.3K",
      thumbnail: "₿",
      videoId: "BL5vUVQvmX4",
      channel: "Tuttle Twins",
      hasVideo: true,
    },
    {
      id: "5",
      title: "Money Management 101",
      duration: "12:34",
      views: "2.1K",
      thumbnail: "💼",
      hasVideo: false,
    },
    {
      id: "4",
      title: "Investing for Beginners",
      duration: "18:45",
      views: "5.3K",
      thumbnail: "📈",
      hasVideo: false,
    },
    {
      id: "6",
      title: "Building Emergency Fund",
      duration: "9:12",
      views: "1.8K",
      thumbnail: "🚨",
      hasVideo: false,
      isPlusOnly: true,
    },
  ]

  const handleVideoClick = (video: Video) => {
    if (video.hasVideo) {
      setSelectedVideo(video)
      setIsModalOpen(true)
    } else if (video.isPlusOnly) {
      alert(
        "This video is available for Plus subscribers only! Upgrade to Plus to access premium content.",
      )
    } else {
      alert("This video is not available yet!")
    }
  }

  return (
    <>
      <div className="space-y-4 pt-1">
        <div className="flex items-center justify-between pb-3">
          <h2 className="text-2xl font-bold">Videos</h2>
          <Button variant="ghost" onClick={onBack}>
            Back to Home
          </Button>
        </div>
        <div className="grid gap-4">
          {videos.map(video => (
            <Card
              key={video.id}
              className={`transition-shadow cursor-pointer ${
                video.hasVideo
                  ? "hover:shadow-md"
                  : video.isPlusOnly
                    ? "opacity-75 hover:opacity-90 border-yellow-200"
                    : "hover:shadow-md"
              }`}
              onClick={() => handleVideoClick(video)}
            >
              <CardContent className="px-4 py-1">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    {video.thumbnail}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">
                      {video.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{video.duration}</span>
                      <span>•</span>
                      <span>{video.views} views</span>
                    </div>
                    {video.isPlusOnly && (
                      <div className="mt-1">
                        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full flex items-center space-x-1 w-fit">
                          <Crown className="h-3 w-3" />
                          <span>Plus Only</span>
                        </span>
                      </div>
                    )}
                  </div>
                  <Play className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="w-[90vw] max-w-none p-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <DialogHeader className="p-4 pb-0">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl font-semibold">
                {selectedVideo?.title}
              </DialogTitle>
            </div>
            {selectedVideo?.channel && (
              <p className="text-sm text-gray-600 mt-1">
                {selectedVideo.channel} • {selectedVideo.duration} •{" "}
                {selectedVideo.views} views
              </p>
            )}
          </DialogHeader>
          <div className="px-4 pb-6">
            {selectedVideo?.videoId && (
              <div className="w-full">
                <div className="relative w-full h-0 pb-[56.25%]">
                  {" "}
                  {/* 16:9 aspect ratio */}
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
                    title={selectedVideo.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
