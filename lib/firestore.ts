import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore"
import { db } from "./firebase"

// Type definitions
export type Task = {
  id?: string
  text: string
  completed: boolean
  userId: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export type StudySession = {
  id?: string
  userId: string
  duration: number // in minutes
  startTime: Timestamp
  endTime?: Timestamp
  completed: boolean
  notes?: string
}

// Tasks collection functions
export const addTask = async (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
  try {
    const docRef = await addDoc(collection(db, "tasks"), {
      ...task,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return { id: docRef.id, ...task }
  } catch (error) {
    console.error("Error adding task:", error)
    throw error
  }
}

export const updateTask = async (id: string, data: Partial<Task>) => {
  try {
    const taskRef = doc(db, "tasks", id)
    await updateDoc(taskRef, {
      ...data,
      updatedAt: serverTimestamp(),
    })
    return true
  } catch (error) {
    console.error("Error updating task:", error)
    throw error
  }
}

export const deleteTask = async (id: string) => {
  try {
    await deleteDoc(doc(db, "tasks", id))
    return true
  } catch (error) {
    console.error("Error deleting task:", error)
    throw error
  }
}

export const getUserTasks = async (userId: string) => {
  try {
    const q = query(collection(db, "tasks"), where("userId", "==", userId), orderBy("createdAt", "desc"))

    const querySnapshot = await getDocs(q)
    const tasks: Task[] = []

    querySnapshot.forEach((doc) => {
      const data = doc.data()
      tasks.push({
        id: doc.id,
        text: data.text,
        completed: data.completed,
        userId: data.userId,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      })
    })

    return tasks
  } catch (error) {
    console.error("Error getting tasks:", error)
    throw error
  }
}

// Study sessions collection functions
export const addStudySession = async (session: Omit<StudySession, "id">) => {
  try {
    const docRef = await addDoc(collection(db, "studySessions"), session)
    return { id: docRef.id, ...session }
  } catch (error) {
    console.error("Error adding study session:", error)
    throw error
  }
}

export const completeStudySession = async (id: string) => {
  try {
    const sessionRef = doc(db, "studySessions", id)
    await updateDoc(sessionRef, {
      completed: true,
      endTime: Timestamp.now(),
    })
    return true
  } catch (error) {
    console.error("Error completing study session:", error)
    throw error
  }
}

export const getUserStudySessions = async (userId: string) => {
  try {
    const q = query(collection(db, "studySessions"), where("userId", "==", userId), orderBy("startTime", "desc"))

    const querySnapshot = await getDocs(q)
    const sessions: StudySession[] = []

    querySnapshot.forEach((doc) => {
      const data = doc.data()
      sessions.push({
        id: doc.id,
        userId: data.userId,
        duration: data.duration,
        startTime: data.startTime,
        endTime: data.endTime,
        completed: data.completed,
        notes: data.notes,
      })
    })

    return sessions
  } catch (error) {
    console.error("Error getting study sessions:", error)
    throw error
  }
}

