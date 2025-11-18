"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Play } from "lucide-react"
import ReactMarkdown from "react-markdown"

// CSS for markdown styling
const markdownStyles = `
  .markdown-content p {
    margin-bottom: 0.5rem;
  }
  
  .markdown-content p:last-child {
    margin-bottom: 0;
  }
  
  .markdown-content strong {
    font-weight: 600;
  }
  
  /* Ensure proper spacing between paragraphs */
  .markdown-content p + p {
    margin-top: 0.5rem;
  }
`

interface VideoRecommendation {
  title: string
  videoId: string
  channel: string
  duration: string
}

interface ChatMessage {
  id: string
  text: string
  sender: "user" | "ai" | "typing"
  timestamp: Date
  videoRecommendation?: VideoRecommendation
}

const TypingIndicator = () => {
  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] p-3 rounded-lg bg-gray-100 text-gray-800">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
          <span className="text-sm text-gray-500">Thinking...</span>
        </div>
      </div>
    </div>
  )
}

export default function ChatTab() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      text: "Hi! I'm your AI finance tutor. Ask me anything about money, saving, investing, or budgeting!",
      sender: "ai",
      timestamp: new Date()
    }
  ])
  const [chatInput, setChatInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const chatContainerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const handleSendMessage = () => {
    if (!chatInput.trim() || isTyping) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: chatInput,
      sender: "user",
      timestamp: new Date()
    }

    setChatMessages(prev => [...prev, userMessage])
    const currentInput = chatInput.toLowerCase()
    setChatInput("")

    // Show typing indicator
    setIsTyping(true)

    // Simulate AI thinking time (2-4 seconds)
    const thinkingTime = Math.random() * 2000 + 2000 // 2-4 seconds

    const preMadeInput = currentInput.includes("budgeting") ||
      currentInput.includes("video")

    setTimeout(() => {
      let aiResponse: ChatMessage

      if (
        preMadeInput
      ) {
        setIsTyping(false)
        aiResponse = {
          id: (Date.now() + 1).toString(),
          text: "Budgeting is one of the most important financial skills to master! It helps you track your income and expenses, save for goals, and avoid overspending. Here's a great video that explains budgeting basics in a clear and easy-to-understand way:",
          sender: "ai",
          timestamp: new Date(),
          videoRecommendation: {
            title: "Budgeting for Kids!",
            videoId: "fGgC1b6mJIo",
            channel: "Pinal County Federal Credit Union",
            duration: "1:26"
          }
        }
      } else {
        // For non-preMade inputs, fetch response from chatbot API
        const fetchChatbotResponse = async () => {
          try {
            const response = await fetch("/api/chat", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                prompt: currentInput,
                user_id: "user_id",
                age_str: "15",
                session_id: "session_002"
              })
            })

            const data = await response.json()

            // Create AI response with the fetched data
            aiResponse = {
              id: (Date.now() + 1).toString(),
              text: data.response || "I'm sorry, I couldn't process that request.",
              sender: "ai",
              timestamp: new Date()
            }

            // Add AI response to chat messages
            setChatMessages(prev => [...prev, aiResponse])

            setIsTyping(false)
          } catch (error) {
            console.error("Error fetching from chatbot API:", error)

            // Create error response if API call fails
            aiResponse = {
              id: (Date.now() + 1).toString(),
              text: "Sorry, I'm having trouble connecting right now. Please try again later.",
              sender: "ai",
              timestamp: new Date()
            }

            // Add error response to chat messages
            setChatMessages(prev => [...prev, aiResponse])
            setIsTyping(false)
          }
        }

        // Call the function to fetch response
        fetchChatbotResponse()
        return // Exit early as we're handling the response asynchronously
      }

      // Only add response to chat messages for preMade inputs
      // For non-preMade inputs, this is handled in the fetchChatbotResponse function
      setChatMessages(prev => [...prev, aiResponse])
    }, preMadeInput ? thinkingTime : 0)
  }

  return (
    <div className="fixed top-0 left-0 w-full h-screen z-10 p-4 pt-7">
      {/* Apply markdown styles */}
      <style dangerouslySetInnerHTML={{ __html: markdownStyles }} />
      <h2 className="text-2xl font-bold mb-4">AI Finance Chat</h2>
      <div className="flex flex-col h-[calc(100vh-165px)]">
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto space-y-4 p-4"
        >
          {chatMessages.map(message => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[95%] p-3 rounded-lg ${
                  message.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <ReactMarkdown>
                  {message.text.replace(/\\n/g, "\n")}
                </ReactMarkdown>

                {/* Video Recommendation with Embedded Player */}
                {message.videoRecommendation && (
                  <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-8 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                          <Play className="h-4 w-4 text-red-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 text-sm leading-tight mb-1">
                            {message.videoRecommendation.title}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {message.videoRecommendation.channel} •{" "}
                            {message.videoRecommendation.duration}
                          </p>
                        </div>
                      </div>

                      {/* Embedded YouTube Video */}
                      <div className="w-full">
                        <div className="relative w-full h-0 pb-[56.25%]">
                          {" "}
                          {/* 16:9 aspect ratio */}
                          <iframe
                            className="absolute top-0 left-0 w-full h-full rounded-lg"
                            src={`https://www.youtube.com/embed/${message.videoRecommendation.videoId}`}
                            title={message.videoRecommendation.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && <TypingIndicator />}
        </div>
        <div className="border-t p-4">
          <div className="flex space-x-2">
            <Input
              placeholder="Ask me about finance..."
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyPress={e => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
              disabled={isTyping}
            />
            <Button onClick={handleSendMessage} disabled={isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
