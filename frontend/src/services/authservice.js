import API from "./api";

const authService = {

    // ==========================
    // LOGIN
    // ==========================

    login: async (username, password) => {

        const response = await API.post("/auth/login", {

            username,

            password

        });

        const data = response.data;

        if (data.access_token) {

            localStorage.setItem(
                "access_token",
                data.access_token
            );

            localStorage.setItem(
                "refresh_token",
                data.refresh_token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

        }

        return data;

    },

    // ==========================
    // REGISTER
    // ==========================

    register: async (userData) => {

        const response = await API.post(

            "/auth/register",

            userData

        );

        return response.data;

    },

    // ==========================
    // REFRESH TOKEN
    // ==========================

    refreshToken: async () => {

        const refreshToken = localStorage.getItem(

            "refresh_token"

        );

        const response = await API.post(

            "/auth/refresh",

            {},

            {

                headers: {

                    Authorization:
                        `Bearer ${refreshToken}`

                }

            }

        );

        localStorage.setItem(

            "access_token",

            response.data.access_token

        );

        return response.data;

    },

    // ==========================
    // LOGOUT
    // ==========================

    logout: () => {

        localStorage.removeItem("access_token");

        localStorage.removeItem("refresh_token");

        localStorage.removeItem("user");

    },

    // ==========================
    // CURRENT USER
    // ==========================

    getCurrentUser: () => {

        const user = localStorage.getItem("user");

        return user ? JSON.parse(user) : null;

    },

    // ==========================
    // TOKEN
    // ==========================

    getToken: () => {

        return localStorage.getItem(

            "access_token"

        );

    },

    // ==========================
    // IS LOGGED IN
    // ==========================

    isAuthenticated: () => {

        return !!localStorage.getItem(

            "access_token"

        );

    },

    // ==========================
    // ROLE
    // ==========================

    getRole: () => {

        const user = authService.getCurrentUser();

        return user ? user.role : null;

    }

};

export default authService;