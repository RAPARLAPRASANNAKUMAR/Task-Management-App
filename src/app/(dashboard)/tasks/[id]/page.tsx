import prisma from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import { Calendar, Edit, MoveLeft, Trash } from "lucide-react"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"

interface TaskPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function TaskPage({ params }: TaskPageProps) {
    const { id } = await params
    const task = await prisma.task.findUnique({
        where: { id },
    })

    if (!task) {
        notFound()
    }

    // Server action for delete could be here, or use API in client component
    // For simplicity and "API routes requirement", I'll make a DELETE button client component
    // But standard link to Edit is fine.

    return (
        <div className="space-y-6 max-w-3xl">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <MoveLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h2 className="text-2xl font-bold tracking-tight">Task Details</h2>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" asChild>
                        <Link href={`/tasks/${task.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="border rounded-lg p-6 bg-card text-card-foreground shadow-sm space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">{task.title}</h1>
                    <div className="flex items-center space-x-3 mt-4">
                        <Badge variant={task.status === "DONE" ? "default" : "secondary"}>
                            {task.status.replace("_", " ")}
                        </Badge>
                        <Badge variant="outline">
                            {task.priority} Priority
                        </Badge>
                        {task.dueDate && (
                            <div className="flex items-center text-sm text-muted-foreground">
                                <Calendar className="mr-2 h-4 w-4" />
                                {format(task.dueDate, "PPP")}
                            </div>
                        )}
                    </div>
                </div>

                {task.description && (
                    <div className="prose dark:prose-invert max-w-none">
                        <h3 className="text-lg font-semibold mb-2">Description</h3>
                        <p className="whitespace-pre-wrap text-muted-foreground">{task.description}</p>
                    </div>
                )}

                <div className="pt-6 border-t flex justify-between text-sm text-muted-foreground">
                    <p>Created: {format(task.createdAt, "PP p")}</p>
                    <p>Last Updated: {format(task.updatedAt, "PP p")}</p>
                </div>
            </div>
        </div>
    )
}
