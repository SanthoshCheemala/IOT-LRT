"use client";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Star, Calendar } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface BookHistoryProps {
    book: any;
    type: "current" | "past";
}

export function BookHistory({ book, type }: BookHistoryProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
        >
            <Card className="p-6">
                <div className="flex gap-6">
                    <div className="relative h-48 w-32 flex-shrink-0 overflow-hidden rounded-lg">
                        <Image
                            src={book.cover}
                            alt={book.title}
                            className="object-cover"
                            fill
                            sizes="(max-width: 128px) 100vw, 128px"
                        />
                    </div>

                    <div className="flex-1 space-y-4">
                        <div>
                            <h3 className="text-2xl font-semibold">{book.title}</h3>
                            <p className="text-muted-foreground">by {book.author}</p>
                        </div>

                        {type === "current" ? (
                            <>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Reading Progress</span>
                                        <span>{book.progress}%</span>
                                    </div>
                                    <Progress value={book.progress} className="h-2" />
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        <span>Due: {new Date(book.dueDate).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="space-y-2">
                                <div className="flex items-center gap-1">
                                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                    <span className="font-medium">{book.rating}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Read from {new Date(book.checkoutDate).toLocaleDateString()} to{" "}
                                    {new Date(book.returnDate).toLocaleDateString()}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </motion.div>
    );
}