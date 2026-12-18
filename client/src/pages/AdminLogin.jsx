
import React, { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { LockKeyhole, Mail } from "lucide-react";

const AdminLogin = () => {

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await login(email, password);

            const redirectPath = location.state?.from?.pathname || "/dashboard";

            navigate(redirectPath, { replace: true });

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">
                    <LockKeyhole size={35} />
                </div>

                <h1>Admin Login</h1>

                <p>Sign in to manage portal resources.</p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <div className="login-input">
                        <Mail size={18} />
                        <input
                            type="email"
                            placeholder="Enter admin email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>

                    <div className="login-input">
                        <LockKeyhole size={18} />
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="login-note">
                    Admin access only. Public registration is not available.
                </p>

            </div>

        </div>
    );
};

export default AdminLogin;
