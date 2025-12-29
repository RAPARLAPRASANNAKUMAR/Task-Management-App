"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Task } from "@prisma/client"
import { format } from "date-fns"
import { Calendar, MoreVertical, Edit, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TaskCardProps {
    task: Task
}

const statusColorMap: Record<string, string> = {
    TODO: "bg-slate-500",
    IN_PROGRESS: "bg-blue-500",
    DONE: "bg-green-500",
}

const priorityColorMap: Record<string, string> = {
    LOW: "bg-slate-500",
    MEDIUM: "bg-yellow-500",
    HIGH: "bg-red-500",
}

export function TaskCard({ task }: TaskCardProps) {
    const router = useRouter()

    const handleDelete = async () => {
        try {
            const res = await fetch(`/api/tasks/${task.id}`, {
                method: "DELETE",
            })
            if (!res.ok) throw new Error("Failed to delete")
            toast.success("Task deleted")
            router.refresh()
        } catch (error) {
            toast.error("Failed to delete task")
        }
    }

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="flex flex-col space-y-1 w-full mr-2">
                    <CardTitle className="text-sm font-medium leading-none">
                        <Link href={`/tasks/${task.id}`} className="hover:underline">
                            {task.title}
                        </Link>
                    </CardTitle>
                    <span className="text-xs text-muted-foreground truncate line-clamp-1">
                        {task.description}
                    </span>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                            <Link href={`/tasks/${task.id}/edit`} className="w-full cursor-pointer">
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600 cursor-pointer" onClick={handleDelete}>
                            <Trash className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            <CardContent>
                <div className="flex items-center space-x-2 text-xs mt-2">
                    <Badge variant="outline" className={statusColorMap[task.status] + " text-white border-none"}>
                        {task.status.replace("_", " ")}
                    </Badge>
                    <Badge variant="outline" className={priorityColorMap[task.priority] + " text-white border-none"}>
                        {task.priority}
                    </Badge>
                </div>
                {task.dueDate && (
                    <div className="flex items-center mt-3 text-xs text-muted-foreground">
                        <Calendar className="mr-1 h-3 w-3" />
                        {format(new Date(task.dueDate), "PPP")}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
