"use client"
import type React from "react"
import { useState } from "react"
import { Button } from "../components/button"
import { Input } from "../components/input"
import { Send } from "lucide-react"
interface MessageInputProps {
  forumId: string
  onMessageSent?: () => void
}

export default function MessageInput({ forumId, onMessageSent }: MessageInputProps) {
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!message.trim()) return
    setIsLoading(true)

     try {
      await createForum({
        content: message,
        forumId,
      })

      setMessage("")
      onMessageSent?.()
    } catch (error) {
      console.error("Error sending message:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4 border-t">
      <Input
        value={message}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>  setMessage(e.target.value)}
        placeholder="כתוב הודעה..."
        disabled={isLoading}
        className="flex-1"
      />
      <Button type="submit" disabled={isLoading || !message.trim()} size="icon">
        <Send className="h-4 w-4" />
      </Button>
    </form>
  )
}

function createForum(arg0: { content: string; forumId: string }) {
  throw new Error("Function not implemented.")
}
