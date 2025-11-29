"use server"

import { db } from "@/db/drizzle"
import { workers, Worker } from "@/db/schema/workers"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function getWorkers(){
  try {
    const allWorkers = await db.select().from(workers)
    return allWorkers
  } catch (error) {
    console.error(error)
    throw error
  }
}

export async function createWorker(worker: Omit<Worker,"id" |"createdAt" | "updatedAt">){
  try {
    await db.insert(workers).values(worker)
  } catch (error) {
    console.error(error)
    return {
      error: "Failed to create user"
    }
  }
}

export async function updateWorker(worker: Omit<Worker,"createdAt" | "updatedAt">){
  try {
    await db.update(workers).set(worker).where(eq(workers.id, worker.id))
  } catch (error) {
    console.error(error)
    return {
      error: "Failed to update user"
    }
  }
}


export async function deleteWorker(id: number){
  try {
    await db.delete(workers).where(eq(workers.id, id))
  } catch (error){
    console.error(error)
    return { error: "Failed to delete user"}
  }

}