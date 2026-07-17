import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const currentUser = authService.getCurrentUser();

        if (currentUser) {

            setUser(currentUser);

        }

        setLoading(false);

    }, []);

    // ======================
    // LOGIN
    // ======================

    const login = async (username, password) => {

        const data = await authService.login(

            username,

            password

        );

        setUser(data.user);

        return data;

    };

    // ======================
    // REGISTER
    // ======================

    const register = async (userData) => {

        return await authService.register(userData);

    };

    // ======================
    // LOGOUT
    // ======================

    const logout = () => {

        authService.logout();

        setUser(null);

    };

    // ======================
    // ROLE
    // ======================

    const role = user ? user.role : null;

    return (

        <AuthContext.Provider

            value={{

                user,

                role,

                loading,

                login,

                register,

                logout,

                isAuthenticated: !!user

            }}

        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(AuthContext);

}