import { ListItem, ListItemText, ListItemAvatar, Avatar, Divider } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import React from "react";

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}

interface UserListItemProps {
    user: User;
}

function UserListItem({ user }: UserListItemProps) {
    return (
        <React.Fragment>
            <ListItem alignItems="flex-start">
                <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'secondary.main' }}>
                        <PersonIcon />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText
                    primary={user.name}
                    secondary={`@${user.username} | ${user.email}`}
                />
            </ListItem>
            <Divider variant="inset" component="li" />
        </React.Fragment>
    );
}

export default UserListItem;