import { IBook } from "./books.types";

export interface IGenre {
    map(arg0: (genre: IGenre) => import("react").JSX.Element): import("react").ReactNode;
    _id: string;
    name: string;
    books: IBook[];
    createdAt: Date;
    updatedAt: Date;
}
