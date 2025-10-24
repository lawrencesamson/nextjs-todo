import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle, Send, X } from "lucide-react"

interface Message {
   id: string
   text: string
   sender: "user" | "bot"
   timestamp: Date
}

export function Chatbot() {
   const [isOpen, setIsOpen] = useState(false)
   const [messages, setMessages] = useState<Message[]>([
      {
         id: "1",
         text: "Hi! I'm your productivity assistant. I can help you organize your tasks, suggest priorities, and keep you motivated. What can I help you with?",
         sender: "bot",
         timestamp: new Date(),
      },
   ])
   const [input, setInput] = useState("")
   const [isLoading, setIsLoading] = useState(false)
   const messagesEndRef = useRef<HTMLDivElement>(null)

   const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
   }

   useEffect(() => {
      scrollToBottom()
   }, [messages])

   const handleSendMessage = async (e: React.FormEvent) => {
      e.preventDefault()
      if (!input.trim()) return

      const userMessage: Message = {
         id: Date.now().toString(),
         text: input,
         sender: "user",
         timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])
      setInput("")
      setIsLoading(true)

      try {
         const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
               message: input,
               conversationHistory: messages,
            }),
         })

         const data = await response.json()

         const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: data.reply,
            sender: "bot",
            timestamp: new Date(),
         }

         setMessages((prev) => [...prev, botMessage])
      } catch (error) {
         console.error("Error sending message:", error)
         const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "Sorry, I encountered an error. Please try again.",
            sender: "bot",
            timestamp: new Date(),
         }
         setMessages((prev) => [...prev, errorMessage])
      } finally {
         setIsLoading(false)
      }
   }

   return (
      <>
         <button
            onClick={() => setIsOpen(!isOpen)}
            className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary via-accent to-primary shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-110"
            aria-label="Open chatbot"
         >
            {isOpen ? <X className="h-6 w-6 text-white" /> : <MessageCircle className="h-6 w-6 text-white" />}
         </button>

         {isOpen && (
            <Card className="fixed bottom-24 right-6 z-40 w-96 max-h-96 flex flex-col border-2 border-border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
               <div className="border-b border-border bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 px-6 py-4">
                  <h3 className="font-bold text-foreground">TaskFlow Assistant</h3>
                  <p className="text-sm text-muted-foreground">Your productivity companion</p>
               </div>

               <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                     <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                        <div
                           className={`max-w-xs rounded-lg px-4 py-2 ${message.sender === "user"
                              ? "bg-gradient-to-r from-primary to-accent text-white rounded-br-none"
                              : "bg-muted text-foreground rounded-bl-none"
                              }`}
                        >
                           <p className="text-sm">{message.text}</p>
                        </div>
                     </div>
                  ))}
                  {isLoading && (
                     <div className="flex justify-start">
                        <div className="bg-muted text-foreground rounded-lg px-4 py-2 rounded-bl-none">
                           <div className="flex space-x-2">
                              <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce"></div>
                              <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce delay-100"></div>
                              <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce delay-200"></div>
                           </div>
                        </div>
                     </div>
                  )}
                  <div ref={messagesEndRef} />
               </div>

               <form onSubmit={handleSendMessage} className="border-t border-border bg-card p-4">
                  <div className="flex gap-2">
                     <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask me anything..."
                        className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={isLoading}
                     />
                     <Button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all"
                        size="sm"
                     >
                        <Send className="h-4 w-4" />
                     </Button>
                  </div>
               </form>
            </Card>
         )}
      </>
   )
}
