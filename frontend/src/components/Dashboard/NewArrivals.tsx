"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { fetchNewArrivals } from "@/utils/api";
import Link from "next/link";
import { useEffect, useState } from "react";

interface IBook {
    isbn: string;
    title: string;
    author: string;
    genre: string;
    description?: string;
    available: boolean;
    tags?: string[];
    imageUrl?: string;
    createdAt: Date;
}

export default function NewArrivals() {
    const [newBooks, setNewBooks] = useState<IBook[]>([]);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const books = await fetchNewArrivals();
                setNewBooks(books);
            } catch (error) {
                console.error("Failed to fetch new arrivals", error);
            }
        };
        fetchBooks();
    }, []);

    return (
        <Card className="border border-gray-200 shadow-md rounded-lg">
            <CardHeader className="bg-blue-100 p-4">
                <CardTitle className="text-lg font-bold text-blue-700">New Arrivals</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex w-max space-x-6 p-4">
                        {newBooks.map((book) => (
                            <Link href={`/books/${book.isbn}`} key={book.isbn} className="w-[200px]">
                                <div className="group relative aspect-[2/3] overflow-hidden rounded-lg shadow-lg">
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                        <h3 className="font-semibold text-white text-base">{book.title}</h3>
                                        <p className="text-sm text-white/80">{book.author}</p>
                                        <Badge
                                            variant={book.available ? "secondary" : "destructive"}
                                            className="mt-2"
                                        >
                                            {book.available ? "Available" : "Checked Out"}
                                        </Badge>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
