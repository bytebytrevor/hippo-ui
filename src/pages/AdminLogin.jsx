import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../auth/auth.service";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await loginAdmin(email, password);
            navigate("/admin/dashboard");
        } catch {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form onSubmit={handleSubmit} className="w-96 p-6 border">
                <h2 className="text-xl font-bold mb-4">Admin Login</h2>

                {error && <p className="text-red-500">{error}</p>}

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-3 p-2 border"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="w-full bg-black text-white p-2">
                    Login
                </button>
            </form>
        </div>
    );
};

export default AdminLogin;