export interface IBook {
    map(arg0: (book: IBook) => import("react").JSX.Element): import("react").ReactNode;
    isbn: string;
    title: string;
    author: string;
    genre: string;
    publisher: string;
    publishedDate: Date;
    description?: string;
    available: boolean;
    borrowedCount: number;
    status: "available" | "checked out" | "reserved" | "maintenance";
    location?: string;
    pages: number;
    dueDate?: Date;
    timesBorrowed: number;
    tags?: string[];
    rating?: number;
    copies?: number;
    reviews ?: string[];
    imageUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}