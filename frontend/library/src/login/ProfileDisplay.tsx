import { useEffect, useState } from "react";
import { CircularProgress, Box, Paper, List, ListItem, ListItemText, Divider, Typography } from "@mui/material";
import { api } from "./api";

interface Loan {
    id: number;
    book: { title: string; author: string };
    loanDate: string;
    dueDate: string | null;
    returnDate: string | null;
    status: string;
}

function ProfileDisplay() {
    const [loans, setLoans] = useState<Loan[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchMyLoans = async () => {
            try {
                const response = await api.get('/loans/my');
                setLoans(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchMyLoans();
    }, []);

    const activeLoans = loans.filter(loan => loan.status !== 'RETURNED');

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Box sx={{ maxWidth: 600, margin: 'auto', mt: 2 }}>
            <Paper elevation={3} sx={{ p: 2 }}>
                {activeLoans.length === 0 ? (
                    <Typography align="center" sx={{ mt: 2, mb: 2 }}>You currently have no active or pending books.</Typography>
                ) : (
                    <List>
                        {activeLoans.map((loan) => (
                            <div key={loan.id}>
                                <ListItem>
                                    <ListItemText
                                        primary={loan.book?.title}
                                        secondary={`Status: ${loan.status} ${loan.dueDate ? '| Due: ' + loan.dueDate : ''}`}
                                    />
                                </ListItem>
                                <Divider />
                            </div>
                        ))}
                    </List>
                )}
            </Paper>
        </Box>
    );
}

export default ProfileDisplay;