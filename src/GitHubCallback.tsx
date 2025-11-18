import { useEffect } from "react";

const GITHUB_CLIENT_ID = import.meta.env.ZUDOKU_PUBLIC_GITHUB_CLIENT_ID as string;
const GITHUB_CLIENT_SECRET = import.meta.env.ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET as string;

/**
 * GitHub OAuth Callback Handler
 * This component handles the OAuth callback from GitHub
 */
export const GitHubCallback = () => {
  useEffect(() => {
    const handleCallback = async () => {
      // Get the authorization code from URL
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");

      if (!code) {
        console.error("No authorization code found");
        window.location.href = "/";
        return;
      }

      try {
        // Exchange code for access token
        // Note: In production, this should be done on the server to keep client_secret secure
        const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            client_id: GITHUB_CLIENT_ID,
            client_secret: GITHUB_CLIENT_SECRET,
            code: code,
          }),
        });

        const tokenData = await tokenResponse.json();

        if (tokenData.error) {
          console.error("Error exchanging code:", tokenData.error);
          window.location.href = "/";
          return;
        }

        const accessToken = tokenData.access_token;

        // Get user information
        const userResponse = await fetch("https://api.github.com/user", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        const userData = await userResponse.json();

        // Get user email (might be private)
        const emailResponse = await fetch("https://api.github.com/user/emails", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        const emails = await emailResponse.json();
        const primaryEmail = emails.find((e: any) => e.primary)?.email || userData.email;

        // Store user data
        localStorage.setItem("github-auth-user", JSON.stringify({
          ...userData,
          email: primaryEmail,
        }));
        localStorage.setItem("github-access-token", accessToken);

        // Redirect to original path or home
        const redirectPath = sessionStorage.getItem("auth-redirect-path") || "/";
        sessionStorage.removeItem("auth-redirect-path");

        window.location.href = redirectPath;
      } catch (error) {
        console.error("Error during GitHub OAuth:", error);
        window.location.href = "/";
      }
    };

    handleCallback();
  }, []);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      flexDirection: "column",
      gap: "1rem"
    }}>
      <div>Authenticating with GitHub...</div>
      <div className="spinner" style={{
        border: "4px solid rgba(0,0,0,0.1)",
        borderTop: "4px solid #0969da",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        animation: "spin 1s linear infinite"
      }} />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

