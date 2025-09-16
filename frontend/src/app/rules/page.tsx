"use client";

import { motion } from "framer-motion";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
    BookOpen,
    Clock,
    Ban,
    AlertCircle,
    DollarSign,
    BookMarked,
    ShieldAlert,
    Library,
} from "lucide-react";

const rules = [
    {
        category: "Borrowing Guidelines",
        icon: BookOpen,
        items: [
            {
                title: "Loan Period",
                content: "Standard loan period is 14 days for all materials. You may borrow up to 3 books at a time.",
            },
            {
                title: "Renewals",
                content: "Books can be renewed once for an additional 7 days if no other student has requested them.",
            },
        ],
    },
    {
        category: "Return Policy",
        icon: Clock,
        items: [
            {
                title: "Late Returns",
                content: "Books must be returned by the due date. A grace period of 24 hours is provided.",
            },
            {
                title: "Return Process",
                content: "Books must be returned to the library desk during operating hours.",
            },
        ],
    },
    {
        category: "Fines & Penalties",
        icon: DollarSign,
        items: [
            {
                title: "Overdue Fines",
                content: "₹10 per day for regular books. Fines must be paid before borrowing new books.",
            },
            {
                title: "Lost or Damaged Books",
                content: "Full replacement cost plus a processing fee of ₹200 will be charged.",
            },
        ],
    },
    {
        category: "Library Conduct",
        icon: Ban,
        items: [
            {
                title: "Quiet Zone",
                content: "Maintain silence in reading areas. Group discussions are only allowed in designated spaces.",
            },
            {
                title: "Food & Drinks",
                content: "No food or drinks allowed in the library except water in sealed containers.",
            },
        ],
    },
];

export default function RulesPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="container mx-auto py-12 px-4">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-8"
                >
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="flex justify-center mb-6">
                            <Library className="h-16 w-16 text-blue-600" />
                        </div>
                        <h1 className="text-4xl font-bold mb-4 text-blue-900">Library Guidelines</h1>
                        <p className="text-blue-600">
                            Please familiarize yourself with our library rules to ensure a pleasant
                            experience for all users.
                        </p>
                    </div>

                    <Alert className="border-blue-200 bg-blue-50 shadow-sm">
                        <BookMarked className="h-4 w-4 text-blue-600" />
                        <AlertDescription className="text-blue-700">
                            Your library account must be in good standing (no overdue books or
                            unpaid fines) to borrow materials.
                        </AlertDescription>
                    </Alert>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                        {rules.map((category) => (
                            <motion.div
                                key={category.category}
                                variants={itemVariants}
                                className="h-full"
                            >
                                <Card className="h-full border-blue-100 shadow-md hover:shadow-lg transition-shadow duration-300">
                                    <CardHeader className="bg-blue-50 border-b border-blue-100">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-full bg-blue-100">
                                                <category.icon className="h-5 w-5 text-blue-600" />
                                            </div>
                                            <CardTitle className="text-blue-900">{category.category}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="pt-4">
                                        <Accordion type="single" collapsible className="w-full">
                                            {category.items.map((item, idx) => (
                                                <AccordionItem key={idx} value={`item-${idx}`}>
                                                    <AccordionTrigger className="text-blue-800 hover:text-blue-600">
                                                        {item.title}
                                                    </AccordionTrigger>
                                                    <AccordionContent className="text-blue-700">
                                                        {item.content}
                                                    </AccordionContent>
                                                </AccordionItem>
                                            ))}
                                        </Accordion>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    <Card className="mt-8 border-red-100 bg-red-50">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <ShieldAlert className="h-5 w-5 text-red-500" />
                                <CardTitle className="text-red-700">Important Notice</CardTitle>
                            </div>
                            <CardDescription className="text-red-600">
                                Violation of library rules may result in temporary or permanent
                                suspension of library privileges
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {["No Photography", "No Loud Conversations", "No Food or Drinks", "No Damage to Books"].map((rule) => (
                                    <Badge
                                        key={rule}
                                        variant="outline"
                                        className="bg-white text-red-500 border-red-200 py-2"
                                    >
                                        <AlertCircle className="mr-1 h-3 w-3" />
                                        {rule}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}