"use client";

import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";
import { format, parseISO } from "date-fns";

export default function DueReminder() {
    // This would be populated from your backend
    const overdueBooks = [
        {
            id: 1,
            title: "The Design of Everyday Things",
            dueDate: "2024-03-20",
            daysOverdue: 2,
        },
    ];

    if (!overdueBooks.length) return null;

    return (
        <Alert variant="destructive" className="flex items-start space-x-3 p-4 border-l-4 border-red-600 bg-red-50 text-red-800">
            <ExclamationTriangleIcon className="h-6 w-6 text-red-600 mt-1" />
            <div>
                <AlertTitle className="text-lg font-semibold">Overdue Books Notice</AlertTitle>
                <AlertDescription className="text-sm">
                    You have {overdueBooks.length} overdue book(s). Please return them to avoid additional fines.
                    <ul className="mt-3 space-y-1 list-disc list-inside">
                        {overdueBooks.map((book) => (
                            <li key={book.id} className="text-sm">
                                <strong>{book.title}</strong> - {book.daysOverdue} days overdue (Due: {format(parseISO(book.dueDate), 'MMM dd, yyyy')})
                            </li>
                        ))}
                    </ul>
                </AlertDescription>
            </div>
        </Alert>
    );
}
