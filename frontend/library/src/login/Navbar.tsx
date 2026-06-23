import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('jwt_token');
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('role');
        navigate('/');
    };

    return (
        <AppBar position="static" sx={{ mb: 4 }}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    Library Management System
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    {!token && (
                        <Button color="inherit" component={RouterLink} to="/">Login</Button>
                    )}
                    {token && (
                        <>
                            <Button color="inherit" component={RouterLink} to="/books">Book List</Button>
                            <Button color="inherit" component={RouterLink} to="/profile">My Profile</Button>
                            {(role === 'STAFF' || role === 'ADMIN' || role === 'LIBRARY_STAFF') && (
                                <>
                                    <Button color="inherit" component={RouterLink} to="/users">User List</Button>
                                    <Button color="inherit" component={RouterLink} to="/add-user">Add User</Button>
                                    <Button color="inherit" component={RouterLink} to="/add-book">Add Book</Button>
                                    <Button color="inherit" component={RouterLink} to="/loans">Manage Loans</Button>
                                </>
                            )}
                            <Button color="error" variant="contained" onClick={handleLogout}>Logout</Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;