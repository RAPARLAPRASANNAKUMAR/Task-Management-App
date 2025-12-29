"use client"

import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function TaskFilters() {
    const router = useRouter()
    const searchParams = useSearchParams()

    // Local state for immediate feedback, though we sync with URL
    const [search, setSearch] = useState(searchParams.get("search") || "")

    // Create query string
    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString())
            if (value && value !== "ALL") {
                params.set(name, value)
            } else {
                params.delete(name)
            }
            return params.toString()
        },
        [searchParams]
    )

    const handleSearch = (term: string) => {
        setSearch(term)
        // Simple debounce logic could stand here, but for MVP separate update is fine or onKeyDown
        // I'll update on blur or enter? Or separate effect?
        // Let's just update route on Enter or blur to avoid too many refreshes
    }

    const applySearch = () => {
        router.push("/?" + createQueryString("search", search))
    }

    const handleFilterChange = (key: string, value: string) => {
        router.push("/?" + createQueryString(key, value))
    }

    const clearFilters = () => {
        setSearch("")
        router.push("/")
    }

    return (
        <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 flex gap-2">
                <Input
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && applySearch()}
                    onBlur={applySearch}
                    className="max-w-sm"
                />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                <Select
                    value={searchParams.get("status") || "ALL"}
                    onValueChange={(val) => handleFilterChange("status", val)}
                >
                    <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All Status</SelectItem>
                        <SelectItem value="TODO">Todo</SelectItem>
                        <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                        <SelectItem value="DONE">Done</SelectItem>
                    </SelectContent>
                </Select>

                <Select
                    value={searchParams.get("priority") || "ALL"}
                    onValueChange={(val) => handleFilterChange("priority", val)}
                >
                    <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All Priority</SelectItem>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="MEDIUM">Medium</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                    </SelectContent>
                </Select>

                <Select
                    value={searchParams.get("sort") || "createdAt"}
                    onValueChange={(val) => handleFilterChange("sort", val)}
                >
                    <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="createdAt">Newest</SelectItem>
                        <SelectItem value="priority">Priority</SelectItem>
                        <SelectItem value="dueDate">Due Date</SelectItem>
                    </SelectContent>
                </Select>

                {(searchParams.get("status") || searchParams.get("priority") || searchParams.get("search") || searchParams.get("sort")) && (
                    <Button variant="ghost" size="icon" onClick={clearFilters} title="Clear filters">
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    )
}
