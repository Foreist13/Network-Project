import { useEffect, useState } from "react";
import { CircularProgress, Box, Paper, List, ListItem, ListItemText, Button, Divider, TextField } from "@mui/material";
import { api } from "./api";

interface Loan {
    id: number;
    book: { title: string };
    user: { username: string };
    loanDate: string;
    dueDate: string | null;
    returnDate: string | null;
    status: string;
}

function LoanListDisplay() {
    const [loans, setLoans] = useState<Loan[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>("");

    const fetchLoans = async () => {
        try {
            const response = await api.get('/loans');
            setLoans(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLoans();
    }, []);

    const updateStatus = async (id: number, newStatus: string) => {
        try {
            await api.put(`/loans/${id}/status`, { status: newStatus });
            fetchLoans();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteLoan = async (id: number) => {
        try {
            await api.delete(`/loans/${id}`);
            fetchLoans();
        } catch (err) {
            console.error(err);
        }
    };

    const filteredLoans = loans.filter(loan =>
        loan.book?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loan.user?.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loan.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Box sx={{ maxWidth: 800, margin: 'auto', mt: 2 }}>
            <TextField
                fullWidth
                label="Search by book, user, or status..."
                variant="outlined"
                margin="normal"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Paper elevation={3} sx={{ mt: 2, p: 2 }}>
                <List>
                    {filteredLoans.map((loan) => (
                        <div key={loan.id}>
                            <ListItem
                                secondaryAction={
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        {loan.status === 'PENDING' && (
                                            <Button variant="contained" color="success" size="small" onClick={() => updateStatus(loan.id, 'APPROVED')}>Approve</Button>
                                        )}
                                        {loan.status === 'APPROVED' && (
                                            <Button variant="contained" color="primary" size="small" onClick={() => updateStatus(loan.id, 'RETURNED')}>Return</Button>
                                        )}
                                        <Button variant="outlined" color="error" size="small" onClick={() => deleteLoan(loan.id)}>Delete</Button>
                                    </Box>
                                }
                            >
                                <ListItemText
                                    primary={`Book: ${loan.book?.title} | User: ${loan.user?.username}`}
                                    secondary={`Status: ${loan.status} | Loan Date: ${loan.loanDate} ${loan.dueDate ? '| Due: ' + loan.dueDate : ''}`}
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

export default LoanListDisplay;