import prisma from "@/lib/prisma"
import { TaskForm } from "@/components/task/TaskForm"
import { notFound } from "next/navigation"

interface EditTaskPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function EditTaskPage({ params }: EditTaskPageProps) {
    const { id } = await params
    const task = await prisma.task.findUnique({
        where: { id },
    })

    if (!task) {
        notFound()
    }

    // Convert dates to strings/dates as needed by React types if passing from Server to Client
    // Prisma Dates are Date objects. Client component props handle them fine in Next 13+ usually,
    // but if it yells about serialization, we convert.
    // TaskForm handles Date object in initialData.

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Edit Task</h3>
                <p className="text-sm text-muted-foreground">
                    Make changes to your task.
                </p>
            </div>
            <div className="p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
                <TaskForm initialData={task} />
            </div>
        </div>
    )
}
