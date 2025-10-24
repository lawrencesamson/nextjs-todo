import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="group flex items-center gap-4 rounded-xl border-2 border-border bg-card p-4 transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="h-6 w-6 border-2 border-primary/50 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-primary data-[state=checked]:to-accent"
      />
      <span
        className={`flex-1 text-base font-medium transition-all duration-200 ${todo.completed ? "line-through text-muted-foreground" : "text-foreground"
          }`}
      >
        {todo.text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(todo.id)}
        className="h-9 w-9 opacity-0 transition-all duration-200 group-hover:opacity-100 text-destructive hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 className="h-5 w-5" />
      </Button>
    </div>
  )
}
