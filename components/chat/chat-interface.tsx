"use client"

import { useState } from "react"
import { ChatSidebar } from "./chat-sidebar"
import { ModelSelector } from "./model-selector"
import { MessageList } from "./message-list"
import { ChatInput } from "./chat-input"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface Conversation {
  id: string
  title: string
  createdAt: Date
  messages: number
}

export function ChatInterface() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "Getting Started",
      createdAt: new Date(),
      messages: 3,
    },
    {
      id: "2",
      title: "Code Review Help",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      messages: 8,
    },
  ])

  const [activeConversationId, setActiveConversationId] = useState<string | null>("1")
  const [selectedModel, setSelectedModel] = useState("openai/gpt-4")
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm here to help you with your questions. How can I assist you today?",
      timestamp: new Date(),
    },
  ])

  const handleNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: `New Chat ${conversations.length + 1}`,
      createdAt: new Date(),
      messages: 0,
    }
    setConversations([newConversation, ...conversations])
    setActiveConversationId(newConversation.id)
    setMessages([])
  }

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id)
    if (id === "1") {
      setMessages([
        {
          id: "1",
          role: "assistant",
          content: "Hello! I'm here to help you with your questions. How can I assist you today?",
          timestamp: new Date(),
        },
      ])
    } else {
      setMessages([])
    }
  }

  const handleDeleteConversation = (id: string) => {
    setConversations(conversations.filter(conv => conv.id !== id))
    if (activeConversationId === id) {
      setActiveConversationId(null)
      setMessages([])
    }
  }

  const handleSendMessage = async (content: string) => {
    if (!activeConversationId) {
      handleNewConversation()
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(({ role, content }) => ({ role, content })),
          model: selectedModel,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
      
      setConversations(prev => 
        prev.map(conv => 
          conv.id === activeConversationId 
            ? { ...conv, messages: conv.messages + 2 }
            : conv
        )
      )
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <ChatSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onNewConversation={handleNewConversation}
        onDeleteConversation={handleDeleteConversation}
      />
      
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-hidden">
          <MessageList messages={messages} isLoading={isLoading} />
        </div>
        
        <div className="flex-shrink-0 border-t p-4 bg-background">
          <div className="max-w-3xl mx-auto flex items-end space-x-4">
            <div className="flex-shrink-0">
              <ModelSelector
                selectedModel={selectedModel}
                onModelChange={setSelectedModel}
              />
            </div>
            <div className="flex-1">
              <ChatInput
                onSendMessage={handleSendMessage}
                disabled={isLoading}
                placeholder={isLoading ? "AI is thinking..." : "Type your message..."}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}