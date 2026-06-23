import { List, Paper } from "@mui/material";
import { ReactNode } from "react";

interface GenericListProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => ReactNode;
}

function GenericList<T>({ items, renderItem }: GenericListProps<T>) {
    return (
        <Paper elevation={3} sx={{ maxWidth: 600, margin: 'auto', mt: 4 }}>
            <List>
                {items.map((item, index) => renderItem(item, index))}
            </List>
        </Paper>
    );
}

export default GenericList;


