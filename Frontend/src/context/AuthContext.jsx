import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext();

// Admin special-case credentials
const ADMIN_EMAIL = 'mohanrajit05@gmail.com';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(localStorage.getItem('userRole') || null);
    const [department, setDepartment] = useState(localStorage.getItem('userDept') || null);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    // Sync theme with HTML root class
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setLoading(true);
            if (currentUser) {
                setUser(currentUser);

                // Admin special case — force admin role for specific email
                if (currentUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
                    setRole('admin');
                    localStorage.setItem('userRole', 'admin');
                } else {
                    // Fetch user role from Firestore
                    try {
                        const docRef = doc(db, "users", currentUser.uid);
                        const docSnap = await getDoc(docRef);
                        if (docSnap.exists()) {
                            const data = docSnap.data();
                            setRole(data.role);
                            setDepartment(data.department || null);
                            localStorage.setItem('userRole', data.role);
                            if (data.department) localStorage.setItem('userDept', data.department);
                        } else {
                            setRole('student');
                            localStorage.setItem('userRole', 'student');
                        }
                    } catch (error) {
                        console.error("Error fetching user role:", error);
                        setRole('student');
                        localStorage.setItem('userRole', 'student');
                    }
                }
            } else {
                setUser(null);
                setRole(null);
                setDepartment(null);
                localStorage.removeItem('userRole');
                localStorage.removeItem('userDept');
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const logout = async () => {
        try {
            await auth.signOut();
            setUser(null);
            setRole(null);
            setDepartment(null);
            localStorage.removeItem('userRole');
            localStorage.removeItem('userDept');
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, role, department, loading, theme, toggleTheme, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
