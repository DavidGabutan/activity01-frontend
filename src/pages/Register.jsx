import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        // Client-side validation
        if (!formData.name.trim()) {
            setError("Name is required.");
            return;
        }

        if (!formData.email.trim()) {
            setError("Email is required.");
            return;
        }

        if (!formData.password.trim()) {
            setError("Password is required.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:8080/api/register",
                formData
            );

            setMessage(
                response.data.message || "Registration successful!"
            );

            setFormData({
                name: "",
                email: "",
                password: ""
            });

        } catch (err) {
            if (err.response) {
                setError(
                    err.response.data.message ||
                    "Registration failed."
                );
            } else {
                setError("Unable to connect to the server.");
            }
        }
    };

    return (
        <div className="container">
            <h1>Registration</h1>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                    />
                </div>

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                    />
                </div>

                <button type="submit">
                    Register
                </button>

            </form>

            {message && (
                <p className="success">
                    {message}
                </p>
            )}

            {error && (
                <p className="error">
                    {error}
                </p>
            )}

            <p>
                Already have an account?{" "}
                <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default Register;