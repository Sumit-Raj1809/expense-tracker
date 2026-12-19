import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { loginUser } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        try {
            const savedUser = sessionStorage.getItem("user");
            const token = sessionStorage.getItem("token");

            return savedUser && token
                ? JSON.parse(savedUser)
                : null;
        } catch {
            return null;
        }
    });

    async function login(email, password) {

        const data = await loginUser({
            email,
            password
        });

        sessionStorage.setItem("token", data.token);

        sessionStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );

        setUser(data.user);
    }

    function logout() {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setUser(null);
    }

    useEffect(() => {

        window.addEventListener(
            "session-expired",
            logout
        );

        return () => {
            window.removeEventListener(
                "session-expired",
                logout
            );
        };

    }, []);

    return (
        <AuthContext.Provider
            value={{ user, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}