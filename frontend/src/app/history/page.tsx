import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Star, Calendar, Clock, BookOpen, CheckCircle, AlertCircle } from "lucide-react";

// BookHistory Component
const BookHistory = ({ book, type }) => {
    const getDaysRemaining = (dueDate) => {
        const remaining = Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
        return remaining;
    };

    return (
        <div className="transform transition-all duration-300 hover:-translate-y-1">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5">
                        {/* Book Cover Placeholder */}
                        <div className="bg-gradient-to-br from-blue-100 to-blue-200 aspect-[3/4] md:aspect-auto md:h-full min-h-[200px] relative flex items-center justify-center">
                            <BookOpen className="h-12 w-12 text-blue-400 opacity-70" />
                            {type === "current" && (
                                <Badge
                                    className="absolute top-4 right-4 bg-blue-500 text-white"
                                >
                                    Reading
                                </Badge>
                            )}
                        </div>

                        {/* Book Details */}
                        <div className="p-6 md:col-span-3 lg:col-span-4 space-y-4">
                            <div>
                                <h3 className="text-2xl font-semibold text-blue-900 mb-1">{book.title}</h3>
                                <p className="text-blue-600">{book.author}</p>
                            </div>

                            {type === "current" ? (
                                <div className="space-y-4">
                                    <div className="flex flex-wrap gap-4">
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4 text-blue-600" />
                                            <span className="text-sm text-gray-600">Checked out: {new Date(book.checkoutDate).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Clock className="h-4 w-4 text-blue-600" />
                                            <span className="text-sm text-gray-600">
                                                Due: {new Date(book.dueDate).toLocaleDateString()}
                                                {getDaysRemaining(book.dueDate) <= 3 && (
                                                    <span className="ml-2 text-red-500 flex items-center">
                                                        <AlertCircle className="h-4 w-4 mr-1" />
                                                        {getDaysRemaining(book.dueDate)} days left
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium text-blue-900">Reading Progress</span>
                                            <span className="text-sm text-blue-600">{book.progress}%</span>
                                        </div>
                                        <Progress value={book.progress} className="h-2" />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="flex flex-wrap gap-4">
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4 text-blue-600" />
                                            <span className="text-sm text-gray-600">Read from: {new Date(book.checkoutDate).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span className="text-sm text-gray-600">Returned: {new Date(book.returnDate).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-1">
                                        {[...Array(5)].map((_, index) => (
                                            <Star
                                                key={index}
                                                className={`h-5 w-5 ${index < book.rating
                                                        ? 'fill-yellow-400 text-yellow-400'
                                                        : 'fill-gray-200 text-gray-200'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

// Main History Page Component
export default function HistoryPage() {
    const currentBooks = [
        {
            id: 1,
            title: "The Midnight Library",
            author: "Matt Haig",
            checkoutDate: "2024-03-10",
            dueDate: "2024-03-24",
            progress: 65,
        },
        {
            id: 2,
            title: "Project Hail Mary",
            author: "Andy Weir",
            checkoutDate: "2024-03-15",
            dueDate: "2024-03-29",
            progress: 30,
        },
    ];

    const pastBooks = [
        {
            id: 3,
            title: "Dune",
            author: "Frank Herbert",
            checkoutDate: "2024-02-01",
            returnDate: "2024-02-15",
            rating: 5,
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="container mx-auto py-8 px-4">
                <div className="space-y-8">
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl md:text-4xl font-bold text-blue-900">Reading History</h1>
                        <Badge variant="outline" className="text-blue-600 border-blue-200">
                            Total Books: {currentBooks.length + pastBooks.length}
                        </Badge>
                    </div>

                    <Card className="border-0 shadow-lg">
                        <CardContent className="p-6">
                            <Tabs defaultValue="current" className="space-y-6">
                                <TabsList className="grid w-full max-w-md grid-cols-2 bg-blue-50">
                                    <TabsTrigger
                                        value="current"
                                        className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                                    >
                                        Currently Reading
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="past"
                                        className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                                    >
                                        Past Readings
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="current" className="space-y-6">
                                    <div className="grid gap-6 transition-all duration-300">
                                        {currentBooks.map((book) => (
                                            <BookHistory key={book.id} book={book} type="current" />
                                        ))}
                                    </div>
                                </TabsContent>

                                <TabsContent value="past" className="space-y-6">
                                    <div className="grid gap-6 transition-all duration-300">
                                        {pastBooks.map((book) => (
                                            <BookHistory key={book.id} book={book} type="past" />
                                        ))}
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}