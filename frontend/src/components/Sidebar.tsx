"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, History, Heart, ScrollText, Menu } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sidebarItems = [
    {
        title: "Dashboard",
        icon: BookOpen,
        href: "/dashboard",
    },
    {
        title: "Reading History",
        icon: History,
        href: "/history",
    },
    {
        title: "Wishlist",
        icon: Heart,
        href: "/wishlist",
    },
    {
        title: "Library Rules",
        icon: ScrollText,
        href: "/rules",
    },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const pathname = usePathname();

    return (
        <div
            className={cn(
                "relative h-screen border-r border-blue-200 bg-white shadow-md duration-300",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            {/* Sidebar Header */}
            <div className="flex h-16 items-center justify-between px-4 bg-blue-600 text-white">
                {!isCollapsed && (
                    <Link href="/dashboard">
                        <h1 className="text-lg font-bold">Campus Library</h1>
                    </Link>
                )}
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-white"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                >
                    <Menu className="h-5 w-5" />
                </Button>
            </div>

            {/* Sidebar Items */}
            <ScrollArea className="h-[calc(100vh-4rem)]">
                <div className="space-y-1 p-2">
                    {sidebarItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={pathname === item.href ? "secondary" : "ghost"}
                                className={cn(
                                    "w-full justify-start rounded-lg transition-all duration-150",
                                    "hover:bg-blue-100 hover:text-blue-800 hover:shadow-md",
                                    isCollapsed && "justify-center",
                                    pathname === item.href
                                        ? "bg-blue-500 text-white"
                                        : "text-blue-600"
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        "h-5 w-5 transition-colors",
                                        pathname === item.href ? "text-white" : "text-blue-600",
                                        "hover:text-blue-800"
                                    )}
                                />
                                {!isCollapsed && (
                                    <span className="ml-3 text-sm font-medium">
                                        {item.title}
                                    </span>
                                )}
                            </Button>
                        </Link>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
}
