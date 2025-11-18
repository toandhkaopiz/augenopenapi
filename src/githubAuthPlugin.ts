import { ZudokuPlugin } from "zudoku";

/**
 * GitHub OAuth Authentication Plugin
 * This plugin handles GitHub OAuth authentication flow
 */

interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string;
  email: string;
}

const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID || "";
const GITHUB_REDIRECT_URI = import.meta.env.VITE_GITHUB_REDIRECT_URI || "http://localhost:3000/auth/callback";

export const githubAuthPlugin: ZudokuPlugin = {
  getDevPortal: (context) => {
    return {
      authentication: {
        provider: "custom",

        // Check if user is authenticated
        isAuthenticated: () => {
          const user = localStorage.getItem("github-auth-user");
          return !!user;
        },

        // Get current user
        getUser: () => {
          const userStr = localStorage.getItem("github-auth-user");
          if (!userStr) return null;

          try {
            const user: GitHubUser = JSON.parse(userStr);
            return {
              id: user.id.toString(),
              email: user.email,
              name: user.name || user.login,
              picture: user.avatar_url,
            };
          } catch {
            return null;
          }
        },

        // Sign in - redirect to GitHub
        signIn: () => {
          const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&redirect_uri=${encodeURIComponent(GITHUB_REDIRECT_URI)}&scope=read:user user:email`;

          // Store current path to redirect back after auth
          sessionStorage.setItem("auth-redirect-path", window.location.pathname);

          window.location.href = githubAuthUrl;
        },

        // Sign out
        signOut: () => {
          localStorage.removeItem("github-auth-user");
          localStorage.removeItem("github-access-token");
          window.location.href = "/";
        },
      },
    };
  },
};

