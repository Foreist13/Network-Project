import { Button, TextField } from "@mui/material";
import { Login } from "@mui/icons-material";
import { Formik } from "formik";
import { useCallback, useMemo } from "react";
import * as yup from "yup";
import { api } from "./api";

function LoginForm() {
    const onSubmit = useCallback(
        async (values: { username: string, password: string }) => {
            try {
                const response = await api.post('/login', values);
                const token = response.data.token;
                const role = response.data.role;

                localStorage.setItem('jwt_token', token);
                localStorage.setItem('role', role);

                window.location.href = '/books';
            } catch (error) {
                alert('Login failed. Please check your console or credentials.');
                console.error(error);
            }
        }, []);

    const validationSchema = useMemo(() => yup.object().shape({
        username: yup.string().required("Username is required!"),
        password: yup.string().required("Password is required!").min(5, "Password is too short!"),
    }), []);

    return (
        <div>
            <Formik initialValues={{ username: '', password: '' }}
                    onSubmit={onSubmit}
                    validationSchema={validationSchema}
                    validateOnChange
                    validateOnBlur>
                {(formik: any) => (
                    <form className='login-form' id={"signForm"} onSubmit={formik.handleSubmit}>
                        <TextField
                            id="username"
                            name="username"
                            label="Username:"
                            variant="standard"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.username && !!formik.errors.username}
                            helperText={formik.touched.username && formik.errors.username as string} />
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
                            startIcon={<Login />}
                            type="submit"
                            disabled={!formik.dirty || !formik.isValid}>
                            Login
                        </Button>
                    </form>
                )}
            </Formik>
        </div>
    );
}

export default LoginForm;