import { createContext, useContext, useState } from "react";
import api from "../api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(
        () => localStorage.getItem("access_token")
    );

    const [username, setUsername] = useState(
        () => localStorage.getItem("username")
    );

    const login = async (credentials) => {
        const response = await api.post("/token/", credentials);

        const { access, refresh } = response.data;

        localStorage.setItem("access_token", access);
        localStorage.setItem("refresh_token", refresh);
        localStorage.setItem("username", credentials.username);

        setAccessToken(access);
        setUsername(credentials.username);
    };

    const logout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("username");

        setAccessToken(null);
        setUsername(null);
    };

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                username,
                isAuthenticated: Boolean(accessToken),
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}   