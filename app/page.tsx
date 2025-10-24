"use client";
import { useState } from "react"
import { TodoList } from "@/components/todo-list"
import { TodoInput } from "@/components/todo-input"
import { TodoStats } from "@/components/todo-stats"
import { Chatbot } from "@/components/chatbot"

export default function Home() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Welcome to your todo list", completed: false },
    { id: 2, text: "Click to mark tasks complete", completed: false },
  ])

  const addTodo = (text: string) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-black tracking-tighter text-foreground sm:text-6xl">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              TaskFlow
            </span>
          </h1>
          <p className="mt-4 text-lg font-medium text-muted-foreground">Organize your day with style</p>
        </div>
        <TodoStats total={todos.length} completed={completedCount} />
        <div className="mb-10">
          <TodoInput onAdd={addTodo} />
        </div>
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        {todos.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-border bg-card/50 p-16 text-center backdrop-blur-sm">
            <p className="text-lg text-muted-foreground">No tasks yet. Add one to get started!</p>
          </div>
        )}
      </div>
      <Chatbot />
    </main>
  )
}
