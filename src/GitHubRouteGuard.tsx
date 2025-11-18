import { useEffect } from "react";

/**
 * GitHub Route Guard
 * Protects routes by checking authentication before allowing access
 */
export const GitHubRouteGuard = () => {
  useEffect(() => {
    const checkAuth = () => {
      const currentPath = window.location.pathname;

      // Check if trying to access private API
      if (currentPath.startsWith("/api-private")) {
        const userStr = localStorage.getItem("github-auth-user");

        if (!userStr) {
          // Store the path they tried to access
          sessionStorage.setItem("auth-redirect-path", currentPath);

          // Show message and redirect
          alert("Please log in with GitHub to access the private API documentation");
          window.location.href = "/api";
        }
      }
    };

    checkAuth();

    // Listen for navigation changes
    const intervalId = setInterval(checkAuth, 500);

    return () => clearInterval(intervalId);
  }, []);

  return null;
};

