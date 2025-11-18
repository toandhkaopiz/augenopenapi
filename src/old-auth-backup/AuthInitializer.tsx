import {useAuth} from "zudoku/hooks";
import {useEffect} from "react";

/**
 * Invisible component that initializes authentication state from localStorage
 * This ensures users remain logged in across page refreshes
 */
export const AuthInitializer = () => {
    const auth = useAuth();

    useEffect(() => {
        // Only initialize if not already authenticated
        if (auth.isAuthenticated) return;

        const storedUser = localStorage.getItem("mock-auth-user");
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                auth.setLoggedIn({
                    profile: user,
                    providerData: {mock: true},
                });
            } catch (e) {
                console.error("Failed to parse stored user", e);
                localStorage.removeItem("mock-auth-user");
            }
        }
    }, [auth.isAuthenticated]);

    return null; // This component doesn't render anything
};

