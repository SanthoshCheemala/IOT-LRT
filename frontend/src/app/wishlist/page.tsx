"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Bell, Trash2, BookOpen, Calendar, User } from "lucide-react";
import Link from "next/link";

const initialWishlist = [
    {
        id: 1,
        title: "The Three-Body Problem",
        author: "Cixin Liu",
        available: false,
        addedDate: "2024-03-01",
        notifyWhenAvailable: true,
    },
    {
        id: 2,
        title: "Foundation",
        author: "Isaac Asimov",
        available: true,
        addedDate: "2024-02-15",
        notifyWhenAvailable: false,
    },
];

export default function WishlistPage() {
    const [wishlist, setWishlist] = useState(initialWishlist);

    const toggleNotification = (id: number) => {
        setWishlist(wishlist.map(book =>
            book.id === id
                ? { ...book, notifyWhenAvailable: !book.notifyWhenAvailable }
                : book
        ));
    };

    const removeFromWishlist = (id: number) => {
        setWishlist(wishlist.filter(book => book.id !== id));
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="container mx-auto py-12 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-lg shadow-sm border border-blue-100">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-100 rounded-full">
                                <BookOpen className="h-6 w-6 text-blue-600" />
                            </div>
                            <h1 className="text-3xl font-bold text-blue-900">My Wishlist</h1>
                        </div>
                        <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-700 border-blue-200">
                            <Heart className="mr-2 h-4 w-4 text-blue-600" />
                            {wishlist.length} Books
                        </Badge>
                    </div>

                    <AnimatePresence>
                        <div className="grid gap-6">
                            {wishlist.map((book) => (
                                <motion.div
                                    key={book.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    whileHover={{ scale: 1.01 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Card className="p-6 border-blue-100 shadow-md hover:shadow-lg transition-shadow">
                                        <div className="flex flex-col sm:flex-row gap-6">
                                            <Link href={`/books/${book.id}`}>
                                                <div className="relative h-48 w-32 bg-blue-100 rounded-lg overflow-hidden flex items-center justify-center">
                                                    <BookOpen className="h-12 w-12 text-blue-600" />
                                                </div>
                                            </Link>

                                            <div className="flex flex-1 flex-col justify-between gap-4">
                                                <div className="space-y-2">
                                                    <Link href={`/books/${book.id}`}>
                                                        <h3 className="text-2xl font-semibold text-blue-900 hover:text-blue-600 transition-colors">
                                                            {book.title}
                                                        </h3>
                                                    </Link>
                                                    <div className="flex items-center gap-2 text-blue-600">
                                                        <User className="h-4 w-4" />
                                                        <p>{book.author}</p>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-blue-500">
                                                        <Calendar className="h-4 w-4" />
                                                        <p>Added on {new Date(book.addedDate).toLocaleDateString()}</p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-4">
                                                    <Badge
                                                        variant={book.available ? "secondary" : "outline"}
                                                        className={`w-fit ${
                                                            book.available 
                                                                ? "bg-green-100 text-green-700 border-green-200" 
                                                                : "bg-yellow-50 text-yellow-700 border-yellow-200"
                                                        }`}
                                                    >
                                                        {book.available ? "Available Now" : "Currently Unavailable"}
                                                    </Badge>

                                                    <div className="flex gap-2 ml-auto">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => toggleNotification(book.id)}
                                                            className={`hover:bg-blue-50 ${
                                                                book.notifyWhenAvailable 
                                                                    ? "text-blue-600" 
                                                                    : "text-blue-400"
                                                            }`}
                                                        >
                                                            <Bell className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => removeFromWishlist(book.id)}
                                                            className="hover:bg-red-50 hover:text-red-500"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </AnimatePresence>

                    {wishlist.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12 bg-white rounded-lg shadow-sm border border-blue-100"
                        >
                            <Heart className="mx-auto h-12 w-12 text-blue-300" />
                            <h3 className="mt-4 text-xl font-medium text-blue-900">Your wishlist is empty</h3>
                            <p className="text-blue-600 mt-2">
                                Browse the library and add books you&apos;d like to read later
                            </p>
                            <Button 
                                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white"
                                onClick={() => window.location.href = '/books'}
                            >
                                Browse Books
                            </Button>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}