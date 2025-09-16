"use client";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchBooksByGenre, fetchGenres } from "@/utils/api"; // Adjust the path as needed
import Link from "next/link";
import { useEffect, useState } from "react";
import { IBook } from "../../../types/books.types";
import { IGenre } from "../../../types/genre.types";

export default function GenreSection() {
    const [genres, setGenres] = useState<IGenre | []>([]);
    const [selectedGenre, setSelectedGenre] = useState("");
    const [books, setBooks] = useState<IBook | null>(null);
    useEffect(() => {
        // Fetch genres initially
        fetchGenres()
            .then((data) => {
                setGenres(data);
                if (data.length) {
                    setSelectedGenre(data[0]._id); // Set the first genre as default
                }
            })
            .catch((error) => console.error("Error fetching genres:", error));
    }, []);

    useEffect(() => {
        if (selectedGenre) {
            fetchBooksByGenre(selectedGenre)
                .then((data) => {
                    setBooks(data)
                })
                .catch((error) => console.error("Error fetching books by genre:", error));
        }
    }, [selectedGenre]);

    return (
        <Card className="border border-gray-200 shadow-md rounded-lg">
            <CardHeader className="bg-blue-100 p-6 rounded-t-lg">
                <CardTitle className="text-lg font-bold text-blue-700">Browse by Genre</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                    Discover books across different categories
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs value={selectedGenre} onValueChange={setSelectedGenre} className="w-full">
                    <TabsList className="mb-6 flex mt-2 justify-start gap-2 overflow-x-auto whitespace-nowrap rounded-lg bg-blue-50 p-3 shadow-inner">
                        {genres?.map((genre) => (
                            <TabsTrigger
                                key={genre._id}
                                value={genre._id}
                                className="px-4 py-2 rounded-md font-medium text-blue-600 hover:bg-blue-100 transition"
                            >
                                {genre.name}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    <TabsContent key={selectedGenre} value={selectedGenre}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2 py-4">
                            {books ? (
                                books.map((book) => (
                                    <Link href={`/books/${book.isbn}`} key={book.isbn}>
                                        <div className="group relative aspect-[2/3] overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
                                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                                <h3 className="text-base font-semibold text-white">{book.title}</h3>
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
                                ))
                            ) : (
                                <p className="text-center text-gray-500 col-span-full">No books available for this genre.</p>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>

            </CardContent>
        </Card>
    );
}
