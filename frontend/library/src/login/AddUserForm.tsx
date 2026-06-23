import { Button, TextField } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { Formik } from "formik";
import { useCallback, useMemo } from "react";
import * as yup from "yup";
import { api } from "./api";
import { useNavigate } from "react-router-dom";

function AddUserForm() {
    const navigate = useNavigate();

    const onSubmit = useCallback(
        async (values: { username: string; name: string; email: string; password: string }, formik: any) => {
            try {
                await api.post('/users', values);
                alert("User added successfully!");
                formik.resetForm();
                navigate('/users');
            } catch (error) {
                console.error(error);
                alert("Failed to add user.");
            }
        }, [navigate]);

    const validationSchema = useMemo(() => yup.object().shape({
        username: yup.string().required("Username is required!"),
        name: yup.string().required("Full name is required!"),
        email: yup.string().email("Invalid email format").required("Email is required!"),
        password: yup.string().required("Password is required!").min(6, "Must be at least 6 characters"),
    }), []);

    return (
        <div>
            <Formik initialValues={{ username: '', name: '', email: '', password: '' }}
                    onSubmit={onSubmit}
                    validationSchema={validationSchema}
                    validateOnChange
                    validateOnBlur>
                {(formik: any) => (
                    <form className='add-user-form' id={"addUserForm"} onSubmit={formik.handleSubmit}>
                        <TextField
                            id="username"
                            name="username"
                            label="Username:"
                            variant="standard"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.username && !!formik.errors.username}
                            helperText={formik.touched.username && formik.errors.username as string}
                        />
                        <TextField
                            id="name"
                            name="name"
                            label="Full Name:"
                            variant="standard"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.name && !!formik.errors.name}
                            helperText={formik.touched.name && formik.errors.name as string}
                        />
                        <TextField
                            id="email"
                            name="email"
                            label="Email Address:"
                            variant="standard"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.email && !!formik.errors.email}
                            helperText={formik.touched.email && formik.errors.email as string}
                        />
                        <TextField
                            id="password"
                            name="password"
                            label="Password:"
                            variant="standard"
                            type="password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && !!formik.errors.password}
                            helperText={formik.touched.password && formik.errors.password as string}
                        />
                        <Button
                            variant="contained"
                            startIcon={<PersonAddIcon />}
                            type="submit"
                            disabled={!formik.dirty || !formik.isValid}>
                            Add User
                        </Button>
                    </form>
                )}
            </Formik>
        </div>
    );
}

export default AddUserForm;