"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Book, Bookmark, BookOpen, Building2, Heart, Star } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Calendar } from "lucide-react";
import { useState } from "react";

const staticBook = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  isbn: "9780743273565",
  genre: "Fiction",
  description: "Set in the summer of 1922 on Long Island, New York, this novel depicts the story of the mysterious Jay Gatsby and his obsessive love for the beautiful Daisy Buchanan.",
  rating: 4.5,
  reviews: 2584,
  publisher: "Scribner",
  publishedDate: "April 10, 1925",
  pages: 180,
  copies: 5,
  location: "Main Library - Fiction Section",
  available: true
};

export default function BookPage() {
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Book Cover */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="sticky top-8 space-y-6">
              <Card className="shadow-lg bg-white overflow-hidden">
                <div className="aspect-[3/4] relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Bookmark className="h-16 w-16 text-blue-400 opacity-70" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className={`${staticBook.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {staticBook.available ? 'Available' : 'Checked Out'}
                    </Badge>
                  </div>
                </div>
              </Card>
              <Card className="shadow-lg bg-white">
                <CardContent className="p-4">
                  <h2 className="text-lg font-semibold text-blue-900 mb-3">Availability Status</h2>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Book className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Total Copies</p>
                        <p className="font-medium">{staticBook.copies}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Available Now</p>
                        <p className="font-medium">{staticBook.copies}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building2 className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Location</p>
                        <p className="font-medium">{staticBook.location}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Book Details */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="space-y-6">
              <Card className="p-6 shadow-lg bg-white">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">{staticBook.genre}</Badge>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-blue-900">{staticBook.title}</h1>
                  <p className="text-xl text-blue-600">by {staticBook.author}</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 font-semibold">{staticBook.rating}</span>
                      <span className="ml-1 text-gray-600">
                        ({staticBook.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  <div className="prose max-w-none">
                    <p className="text-lg leading-relaxed text-gray-700">{staticBook.description}</p>
                  </div>
                </div>
              </Card>
              <Card className="shadow-lg bg-white">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-blue-900 mb-4">Book Details</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">ISBN</p>
                      <p className="font-medium">{staticBook.isbn}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Publisher</p>
                      <p className="font-medium">{staticBook.publisher}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Published Date</p>
                      <p className="font-medium">{staticBook.publishedDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Pages</p>
                      <p className="font-medium">{staticBook.pages}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
                      <DialogTrigger asChild>
                        <Button
                          size="lg"
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                        >
                          Request Book
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Confirm Checkout</DialogTitle>
                          <DialogDescription>
                            You are about to check out "{staticBook.title}". The standard loan period is 14 days.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Card className="bg-blue-50">
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-5 w-5 text-blue-600" />
                                <span className="text-blue-900">
                                  Due Date: {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                                </span>
                              </div>
                            </CardContent>
                          </Card>
                          <Button
                            className="w-full bg-blue-600 hover:bg-blue-700"
                            onClick={() => setIsCheckoutOpen(false)}
                          >
                            Confirm Checkout
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button
                      size="lg"
                      variant={isInWishlist ? "secondary" : "outline"}
                      className={`flex items-center gap-2 ${
                        isInWishlist
                          ? "bg-pink-100 text-pink-700 hover:bg-pink-200 border-pink-200"
                          : "hover:bg-pink-50 hover:text-pink-600"
                      }`}
                      onClick={() => setIsInWishlist(!isInWishlist)}
                    >
                      <Heart className={`h-5 w-5 ${isInWishlist ? "fill-current" : ""}`} />
                      {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
