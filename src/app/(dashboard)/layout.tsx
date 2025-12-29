import { Sidebar } from "@/components/layout/Sidebar"
import { MobileSidebar } from "@/components/layout/MobileSidebar"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="h-full relative">
            <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-50">
                <Sidebar />
            </div>
            <main className="md:pl-72">
                <div className="flex items-center p-4 md:hidden">
                    <MobileSidebar />
                </div>
                <div className="h-full p-8 pt-6">
                    {children}
                </div>
            </main>
        </div>
    )
}
