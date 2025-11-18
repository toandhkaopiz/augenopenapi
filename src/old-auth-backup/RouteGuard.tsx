import { useAuth } from "zudoku/hooks";
import { useEffect } from "react";


/**
 * Component that protects routes by redirecting unauthenticated users
 * Checks if user is trying to access /api-private/* routes
 */
export const RouteGuard = () => {
    const auth = useAuth();

    useEffect(() => {
        // Check if user is trying to access private API routes
        const currentPath = window.location.pathname;

        if (currentPath.startsWith("/api-private")) {
            if (!auth.isAuthenticated) {
                // Store the attempted URL to redirect back after login
                sessionStorage.setItem("redirectAfterLogin", currentPath);
                // Redirect to the public API with a message
                window.history.replaceState(null, "", "/api");
                window.location.href = "/api";

                // Show an alert (you can replace this with a toast notification)
                setTimeout(() => {
                    alert("Please login to access the private API documentation");
                }, 100);
            }
        }
    }, [auth.isAuthenticated]);

    return null;
};

