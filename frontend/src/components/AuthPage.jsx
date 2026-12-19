import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { registerUser } from "../services/authService";

function AuthPage() {

    const { login } = useAuth();

    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {

        event.preventDefault();

        if (loading) return;

        setError("");
        setMessage("");
        setLoading(true);

        try {

            if (isRegister) {

                await registerUser({
                    name,
                    email,
                    password
                });

                setIsRegister(false);
                setPassword("");
                setMessage(
                    "Registration successful. Please login."
                );

            } else {

                await login(email, password);

            }

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }
    }

    function toggleMode() {
        setIsRegister(previous => !previous);
        setError("");
        setMessage("");
        setPassword("");
    }

    const inputStyle =
        "w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500";

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">

                <h1 className="text-3xl font-bold text-indigo-600 text-center">
                    Expense Tracker
                </h1>

                <h2 className="text-xl font-semibold text-center mt-4 mb-6">
                    {isRegister ? "Create Account" : "Welcome Back"}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    {isRegister && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            aria-label="Full Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className={inputStyle}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email Address"
                        aria-label="Email Address"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className={inputStyle}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        aria-label="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        minLength={isRegister ? 8 : undefined}
                        className={inputStyle}
                        required
                    />

                    {error && (
                        <p role="alert" className="text-red-600 text-sm">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p role="status" className="text-green-600 text-sm">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg p-3 font-medium disabled:opacity-50 cursor-pointer"
                    >
                        {loading
                            ? "Please wait..."
                            : isRegister
                                ? "Register"
                                : "Login"}
                    </button>

                </form>

                <p className="text-center text-sm text-slate-600 mt-6">

                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <button
                        type="button"
                        disabled={loading}
                        onClick={toggleMode}
                        className="ml-2 text-indigo-600 font-semibold cursor-pointer"
                    >
                        {isRegister ? "Login" : "Register"}
                    </button>

                </p>

            </div>

        </div>
    );
}

export default AuthPage;