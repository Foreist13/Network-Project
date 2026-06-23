import { useEffect, useState } from "react";
import { Typography, CircularProgress, Box, TextField } from "@mui/material";
import GenericList from "./GenericList";
import BookListItem, { Book } from "./BookListItem";
import { api } from "./api";

function BookListDisplay() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>("");

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await api.get('/books');
                setBooks(response.data);
            } catch (err) {
                setError("Failed to fetch books from the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return <Typography color="error" align="center">{error}</Typography>;
    }

    return (
        <Box sx={{ maxWidth: 600, margin: 'auto' }}>
            <TextField
                fullWidth
                label="Search by title or author..."
                variant="outlined"
                margin="normal"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <GenericList
                items={filteredBooks}
                renderItem={(book) => (
                    <BookListItem key={book.id} book={book} />
                )}
            />
        </Box>
    );
}

export default BookListDisplay;