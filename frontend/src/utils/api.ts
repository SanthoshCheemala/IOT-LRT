import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5001/",
    headers: { "Content-Type": "application/json" },
    withCredentials: true,
});

export const loginUser = async (email: string, password: string) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
};

export const logoutUser = async () => {
    const response = await api.post("/auth/logout");
    return response.data;
}

export const fetchNewArrivals = async () => {
    const response = await api.get("/books/fetch/new-arrivals");
    return response.data;
};

export const fetchBook = async (isbn: string) => { // Add isbn parameter
    const response = await api.get(`/books/${isbn}`);
    return response.data;
};

// Fetch genres
export const fetchGenres = async () => {
    const response = await api.get("/genres/list");
    return response.data;
};

// Fetch books by genre
export const fetchBooksByGenre = async (genreId: string) => {
    const response = await api.get(`/genres/${genreId}/books`);
    return response.data;
};