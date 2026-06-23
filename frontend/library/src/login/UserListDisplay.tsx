import { useEffect, useState } from "react";
import { CircularProgress, Box, Paper, List, ListItem, ListItemText, Divider, TextField, Typography } from "@mui/material";
import { api } from "./api";

interface User {
    id: number;
    username: string;
    email: string;
    name: string;
}

function UserListDisplay() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/users');
                setUsers(response.data);
            } catch (err) {
                setError("Failed to fetch users from the server.");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user =>
        user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    if (error) {
        return <Typography color="error" align="center">{error}</Typography>;
    }

    return (
        <Box sx={{ maxWidth: 600, margin: 'auto', mt: 2 }}>
            <TextField
                fullWidth
                label="Search by username, email, or name..."
                variant="outlined"
                margin="normal"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Paper elevation={3} sx={{ mt: 2 }}>
                <List>
                    {filteredUsers.map((user) => (
                        <div key={user.id}>
                            <ListItem>
                                <ListItemText
                                    primary={user.username}
                                    secondary={`Name: ${user.name} | Email: ${user.email}`}
                                />
                            </ListItem>
                            <Divider />
                        </div>
                    ))}
                </List>
            </Paper>
        </Box>
    );
}

export default UserListDisplay;