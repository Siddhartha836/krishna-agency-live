import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userInfo = localStorage.getItem('ka_user');
        if (userInfo) {
            try {
                const parsed = JSON.parse(userInfo);
                setUser(parsed);
                // Pre-configure axios with the token for subsequent requests
                axios.defaults.headers.common['Authorization'] = `Bearer ${parsed.token}`;
            } catch (err) {
                console.error('Identity Restoration Failure:', err);
                localStorage.removeItem('ka_user');
            }
        }
        setLoading(false);
    }, []);

    // Session Interceptor - Termination of concurrent logins
    useEffect(() => {
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response && error.response.status === 401 && error.response.data.sessionExpired) {
                    logout();
                    window.location.href = '/login?reason=concurrent_login';
                }
                return Promise.reject(error);
            }
        );
        return () => axios.interceptors.response.eject(interceptor);
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await axios.post('/api/users/login', { email, password });
            loginWithData(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    const loginWithData = (data) => {
        localStorage.setItem('ka_user', JSON.stringify(data));
        setUser(data);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ka_user');
        delete axios.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, loginWithData }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
