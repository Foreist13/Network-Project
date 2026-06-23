import { Button, TextField } from "@mui/material";
import LibraryAddIcon from "@mui/icons-material/LibraryAdd";
import { Formik } from "formik";
import { useCallback, useMemo } from "react";
import * as yup from "yup";
import { api } from "./api";
import { useNavigate } from "react-router-dom";

function AddBookForm() {
    const navigate = useNavigate();

    const onSubmit = useCallback(
        async (values: { title: string; author: string; year: string; availableCopies: string }, formik: any) => {
            try {
                const formattedValues = {
                    title: values.title,
                    author: values.author,
                    yearPublished: Number(values.year),
                    availableCopies: Number(values.availableCopies)
                };

                await api.post('/books', formattedValues);
                alert("Book added successfully!");
                formik.resetForm();
                navigate('/books');
            } catch (error: any) {
                console.error("Backend Error Details:", error.response?.data);
                alert("Failed to add book. Check console for details.");
            }
        }, [navigate]);

    const validationSchema = useMemo(() => yup.object().shape({
        title: yup.string().required("Title is required!"),
        author: yup.string().required("Author is required!"),
        year: yup.number()
            .typeError("Year must be a valid number")
            .required("Publication year is required!")
            .positive()
            .integer(),
        availableCopies: yup.number()
            .typeError("Must be a valid number")
            .required("Number of copies is required!")
            .min(1, "Must have at least 1 copy")
            .integer()
    }), []);

    return (
        <div>
            <Formik initialValues={{ title: '', author: '', year: '', availableCopies: '' }}
                    onSubmit={onSubmit}
                    validationSchema={validationSchema}
                    validateOnChange
                    validateOnBlur>
                {(formik: any) => (
                    <form className='add-book-form' id={"addBookForm"} onSubmit={formik.handleSubmit}>
                        <TextField
                            id="title"
                            name="title"
                            label="Book Title:"
                            variant="standard"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.title && !!formik.errors.title}
                            helperText={formik.touched.title && formik.errors.title as string}
                        />
                        <TextField
                            id="author"
                            name="author"
                            label="Author:"
                            variant="standard"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.author && !!formik.errors.author}
                            helperText={formik.touched.author && formik.errors.author as string}
                        />
                        <TextField
                            id="year"
                            name="year"
                            label="Publication Year:"
                            variant="standard"
                            type="number"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.year && !!formik.errors.year}
                            helperText={formik.touched.year && formik.errors.year as string}
                        />
                        <TextField
                            id="availableCopies"
                            name="availableCopies"
                            label="Available Copies:"
                            variant="standard"
                            type="number"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.availableCopies && !!formik.errors.availableCopies}
                            helperText={formik.touched.availableCopies && formik.errors.availableCopies as string}
                        />
                        <Button
                            variant="contained"
                            startIcon={<LibraryAddIcon />}
                            type="submit"
                            disabled={!formik.dirty || !formik.isValid}>
                            Add Book
                        </Button>
                    </form>
                )}
            </Formik>
        </div>
    );
}

export default AddBookForm;