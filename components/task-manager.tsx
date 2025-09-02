"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Trash2, Edit, Save, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/app/firebase-provider"
import { addTask, updateTask, deleteTask, getUserTasks, type Task } from "@/lib/firestore"

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState("")
  const [editingTask, setEditingTask] = useState<string | null>(null)
  const [editText, setEditText] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()

  // Fetch tasks when component mounts or user changes
  useEffect(() => {
    const fetchTasks = async () => {
      if (!user) {
        setTasks([])
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        const userTasks = await getUserTasks(user.uid)
        setTasks(userTasks)
      } catch (error) {
        console.error("Error fetching tasks:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTasks()
  }, [user])

  const handleAddTask = async () => {
    if (newTask.trim() === "" || !user) return

    try {
      const task = {
        text: newTask,
        completed: false,
        userId: user.uid,
      }

      const newTaskWithId = await addTask(task)
      setTasks((prevTasks) => [newTaskWithId, ...prevTasks])
      setNewTask("")
    } catch (error) {
      console.error("Error adding task:", error)
    }
  }

  const handleToggleTask = async (id: string) => {
    if (!id) return

    const task = tasks.find((t) => t.id === id)
    if (!task) return

    try {
      await updateTask(id, { completed: !task.completed })
      setTasks((prevTasks) => prevTasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
    } catch (error) {
      console.error("Error toggling task:", error)
    }
  }

  const handleDeleteTask = async (id: string) => {
    if (!id) return

    try {
      await deleteTask(id)
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id))
    } catch (error) {
      console.error("Error deleting task:", error)
    }
  }

  const startEditing = (task: Task) => {
    if (!task.id) return
    setEditingTask(task.id)
    setEditText(task.text)
  }

  const saveEdit = async (id: string) => {
    if (!id) return

    try {
      await updateTask(id, { text: editText })
      setTasks((prevTasks) => prevTasks.map((t) => (t.id === id ? { ...t, text: editText } : t)))
      setEditingTask(null)
    } catch (error) {
      console.error("Error updating task:", error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-2 text-sm text-muted-foreground">Loading tasks...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <p className="text-muted-foreground">Please sign in to manage your tasks</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Input
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAddTask()
          }}
        />
        <Button onClick={handleAddTask} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {tasks.length === 0 ? (
          <p className="text-center text-muted-foreground">No tasks yet. Add one to get started!</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "flex items-center justify-between rounded-lg border p-3 transition-colors",
                task.completed ? "border-muted bg-muted/50" : "border-border",
              )}
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => task.id && handleToggleTask(task.id)}
                  id={`task-${task.id}`}
                />
                {editingTask === task.id ? (
                  <Input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="h-8"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && task.id) saveEdit(task.id)
                    }}
                  />
                ) : (
                  <label
                    htmlFor={`task-${task.id}`}
                    className={cn("cursor-pointer", task.completed && "text-muted-foreground line-through")}
                  >
                    {task.text}
                  </label>
                )}
              </div>
              <div className="flex gap-1">
                {editingTask === task.id ? (
                  <Button variant="ghost" size="icon" onClick={() => task.id && saveEdit(task.id)}>
                    <Save className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button variant="ghost" size="icon" onClick={() => startEditing(task)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={() => task.id && handleDeleteTask(task.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

