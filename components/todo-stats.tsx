interface TodoStatsProps {
  total: number
  completed: number
}

export function TodoStats({ total, completed }: TodoStatsProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="mb-10 grid grid-cols-3 gap-4">
      <div className="rounded-xl border-2 border-border bg-card p-5 transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Tasks</p>
        <p className="mt-2 text-3xl font-black text-foreground">{total}</p>
      </div>
      <div className="rounded-xl border-2 border-border bg-card p-5 transition-all duration-200 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Completed</p>
        <p className="mt-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-3xl font-black text-transparent">
          {completed}
        </p>
      </div>
      <div className="rounded-xl border-2 border-border bg-card p-5 transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Progress</p>
        <p className="mt-2 text-3xl font-black text-foreground">{percentage}%</p>
      </div>
    </div>
  )
}
