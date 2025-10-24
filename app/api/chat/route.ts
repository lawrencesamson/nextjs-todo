import { generateText } from "ai"

export async function POST(request: Request) {
   try {
      const { message, conversationHistory } = await request.json()

      const conversationContext = conversationHistory
         .map((msg: any) => `${msg.sender === "user" ? "User" : "Assistant"}: ${msg.text}`)
         .join("\n")

      const systemPrompt = `You are TaskFlow Assistant, a helpful productivity companion designed to help users manage their tasks and stay organized. 
You have expertise in:
- Task prioritization and organization
- Productivity tips and time management
- Motivation and encouragement
- Breaking down complex tasks into smaller steps

Keep responses concise (1-2 sentences), friendly, and actionable. If the user asks about their tasks, provide helpful suggestions for organization and prioritization.`

      const { text } = await generateText({
         model: "openai/gpt-4o-mini",
         system: systemPrompt,
         prompt: `${conversationContext}\n\nUser: ${message}\n\nAssistant:`,
      })

      return Response.json({ reply: text })
   } catch (error) {
      console.error("Chat API error:", error)
      return Response.json({ reply: "Sorry, I encountered an error. Please try again." }, { status: 500 })
   }
}
