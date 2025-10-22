import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

// Usuario ejemplo : { name: "Juan", role: 'admin|user' }
const KEY = 'rolesapp_auth_v1';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
    });

    useEffect(() => {
        try {
            if(user) localStorage.setItem(KEY, JSON.stringify(user));
            else localStorage.removeItem(KEY);
        } catch { /* Ignorar errores */ }
    }, [user]);

    const login = ({ name, role }) => setUser({ name, role });
    const logout = () => setUser(null);

    const isAdmin = user?.role === 'admin';
    const isUser = user?.role === 'user';

    return (
        <AuthContext.Provider value={{ user, login, logout, isAdmin, isUser }}>
            {children}
        </AuthContext.Provider>
    );
    
}