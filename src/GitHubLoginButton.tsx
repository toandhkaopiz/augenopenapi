import { useEffect, useState } from "react";
import { Button } from "zudoku/components";

interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  email: string;
}

const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID || "";
const GITHUB_REDIRECT_URI = import.meta.env.VITE_GITHUB_REDIRECT_URI || "http://localhost:3000/auth/callback";

/**
 * GitHub Login Button Component
 * Displays login/logout button based on authentication state
 */
export const GitHubLoginButton = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const userStr = localStorage.getItem("github-auth-user");
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem("github-auth-user");
      }
    }
  }, []);

  const handleLogin = () => {
    // Store current path to redirect back after auth
    sessionStorage.setItem("auth-redirect-path", window.location.pathname);

    // Redirect to GitHub OAuth
    window.location.href = `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&redirect_uri=${encodeURIComponent(GITHUB_REDIRECT_URI)}&scope=read:user user:email`;
  };

  const handleLogout = () => {
    localStorage.removeItem("github-auth-user");
    localStorage.removeItem("github-access-token");
    setUser(null);
    setIsAuthenticated(false);
    window.location.href = "/";
  };

  if (isAuthenticated && user) {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "4px 8px"
      }}>
        <img
          src={user.avatar_url}
          alt={user.name || user.login}
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "2px solid var(--border)"
          }}
        />
        <span style={{
          fontSize: "14px",
          fontWeight: "500",
          color: "var(--foreground)"
        }}>
          {user.name || user.login}
        </span>
        <Button onClick={handleLogout} variant="outline" size="sm">
          Logout
        </Button>
      </div>
    );
  }

  return (
    <Button onClick={handleLogin} variant="default" size="sm">
      <svg
        height="16"
        width="16"
        viewBox="0 0 16 16"
        style={{ marginRight: "8px" }}
        fill="currentColor"
      >
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
      </svg>
      Login with GitHub
    </Button>
  );
};

