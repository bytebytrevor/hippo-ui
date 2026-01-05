import api from "../api/axios";

export const loginAdmin = async (email, password) => {
    const res = await api.post("/auth/admin/login", {
        email,
        password,
    });

    localStorage.setItem("admin_token", res.data.token);
    return res.data;
};

export const logoutAdmin = () => {
    localStorage.removeItem("admin_token");
};

export const isAuthenticated = () => {
    return !!localStorage.getItem("admin_token");
};