import { ListItem, ListItemText, ListItemAvatar, Avatar, Typography, Divider, Button, Box } from "@mui/material";
import BookIcon from "@mui/icons-material/Book";
import React, { useState } from "react";
import { api } from "./api";

export interface Book {
    id: number;
    title: string;
    author: string;
    yearPublished: number;
    availableCopies: number;
}

interface BookListItemProps {
    book: Book;
}

function BookListItem({ book }: BookListItemProps) {
    const [status, setStatus] = useState<string>("");

    const handleBorrow = async () => {
        try {
            await api.post('/loans/request', { bookId: book.id });
            setStatus("Request Sent!");
        } catch (error: any) {
            setStatus("Failed to request");
        }
    };

    return (
        <React.Fragment>
            <ListItem alignItems="flex-start" secondaryAction={
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <Button variant="contained" size="small" onClick={handleBorrow} disabled={book.availableCopies <= 0 || status !== ""}>
                        Borrow
                    </Button>
                    {status && <Typography variant="caption" color="primary">{status}</Typography>}
                </Box>
            }>
                <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <BookIcon />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText
                    primary={book.title}
                    secondary={
                        <React.Fragment>
                            <Typography
                                sx={{ display: 'inline' }}
                                component="span"
                                variant="body2"
                                color="text.primary"
                            >
                                {book.author}
                            </Typography>
                            {` — Published: ${book.yearPublished} | Available Copies: ${book.availableCopies}`}
                        </React.Fragment>
                    }
                />
            </ListItem>
            <Divider variant="inset" component="li" />
        </React.Fragment>
    );
}

export default BookListItem;