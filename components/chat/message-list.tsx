"use client"

import { useState, useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ThinkingLoader } from "./thinking-loader"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface MessageListProps {
  messages: Message[]
  isLoading?: boolean
}

export function MessageList({ messages, isLoading = false }: MessageListProps) {
  const [mounted, setMounted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  useEffect(() => {
    // Also scroll when message content changes (for streaming)
    const lastMessage = messages[messages.length - 1]
    if (lastMessage && lastMessage.role === "assistant") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.map(m => m.content).join(""), messages.length])

  const formatTime = (date: Date) => {
    if (!mounted) {
      return ""
    }
    return date.toLocaleTimeString()
  }

  return (
    <ScrollArea className="h-full w-full">
      <div className="p-6">
        <div className="space-y-6 max-w-3xl mx-auto">
          {messages.filter((message) => {
            // Hide empty assistant messages when thinking loader is shown
            if (message.role === "assistant" && !message.content && isLoading) {
              return false;
            }
            return true;
          }).map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-lg ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground ml-auto"
                    : "bg-muted"
                }`}
              >
                <div className="whitespace-pre-wrap break-words">
                  {message.content}
                </div>
                <div className="text-xs mt-2 opacity-70">
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            !messages.length || 
            messages[messages.length - 1]?.role !== "assistant" || 
            !messages[messages.length - 1]?.content
          ) && <ThinkingLoader />}
          
          {messages.length === 0 && !isLoading && (
            <div className="text-center text-muted-foreground py-12">
              <p className="text-lg">Start a new conversation</p>
              <p className="text-sm">Type a message below to get started</p>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>
    </ScrollArea>
  )
}