
import React, { createContext, useState } from "react";

import {
    adminLogin,
    setApiToken
} from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [admin, setAdmin] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(false);


    // ADMIN LOGIN
    const login = async (email, password) => {

        setLoading(true);

        try {
            const data = await adminLogin(email, password);

            // Store JWT token in React state
            setToken(data.token);

            // Share token with API service
            setApiToken(data.token);

            // Store admin information in React state
            setAdmin(data.admin);

            return data;

        } finally {
            setLoading(false);
        }
    };


    // ADMIN LOGOUT
    const logout = () => {

        setToken(null);
        setApiToken(null);
        setAdmin(null);
    };


    const isAuthenticated = !!token && !!admin;


    return (
        <AuthContext.Provider
            value={{
                admin,
                token,
                loading,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
