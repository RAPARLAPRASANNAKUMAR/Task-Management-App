import prisma from "@/lib/prisma"
import { TaskCard } from "@/components/task/TaskCard"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus } from "lucide-react"
import { TaskFilters } from "@/components/task/TaskFilters"
import { Prisma } from "@prisma/client"

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic'

interface TasksPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function TasksPage({ searchParams }: TasksPageProps) {
    const params = await searchParams
    const status = typeof params.status === 'string' ? params.status : undefined
    const priority = typeof params.priority === 'string' ? params.priority : undefined
    const search = typeof params.search === 'string' ? params.search : undefined
    const sort = typeof params.sort === 'string' ? params.sort : "createdAt"

    const orderBy = sort === "priority"
        ? { priority: Prisma.SortOrder.desc } // HIGH to LOW
        : sort === "dueDate"
            ? { dueDate: Prisma.SortOrder.asc } // Soonest first
            : { createdAt: Prisma.SortOrder.desc } // Newest first

    const where: Prisma.TaskWhereInput = {
        ...(status && status !== 'ALL' ? { status: status as any } : {}),
        ...(priority && priority !== 'ALL' ? { priority: priority as any } : {}),
        ...(search ? {
            OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ]
        } : {})
    }

    const tasks = await prisma.task.findMany({
        where,
        orderBy,
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">My Tasks</h2>
                <div className="flex items-center space-x-2">
                    <Button asChild>
                        <Link href="/tasks/new">
                            <Plus className="mr-2 h-4 w-4" /> Create Task
                        </Link>
                    </Button>
                </div>
            </div>

            <TaskFilters />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
                {tasks.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-12 text-muted-foreground border border-dashed rounded-lg">
                        <p>No tasks found.</p>
                        <Button variant="link" asChild className="mt-2">
                            <Link href="/tasks/new">Create a new task</Link>
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
