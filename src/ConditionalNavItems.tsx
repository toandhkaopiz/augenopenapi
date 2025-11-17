import { useAuth } from "zudoku/hooks";
import { useEffect } from "react";

/**
 * Component that hides the private API navigation item when user is not authenticated
 * This provides a better UX by not showing links to protected content
 */
export const ConditionalNavHider = () => {
    const auth = useAuth();

    useEffect(() => {
        // Find and hide/show the private API link based on auth state
        const privateApiLink = document.querySelector('a[href="/api-private"]');
        if (privateApiLink) {
            const navItem = privateApiLink.closest('li') || privateApiLink.closest('[role="menuitem"]');
            if (navItem) {
                if (auth.isAuthenticated) {
                    (navItem as HTMLElement).style.display = '';
                } else {
                    (navItem as HTMLElement).style.display = 'none';
                }
            }
        }
    }, [auth.isAuthenticated]);

    return null;
};

