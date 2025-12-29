import { TaskForm } from "@/components/task/TaskForm"

export default function CreateTaskPage() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Create Task</h3>
                <p className="text-sm text-muted-foreground">
                    Add a new task to your list.
                </p>
            </div>
            <div className="p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
                <TaskForm />
            </div>
        </div>
    )
}
