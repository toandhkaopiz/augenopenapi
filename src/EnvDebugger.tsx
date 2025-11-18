import { useEffect } from "react";

/**
 * Debug component to check environment variables
 */
export const EnvDebugger = () => {
  useEffect(() => {
    console.log("=== Environment Variables Debug ===");
    console.log("ZUDOKU_PUBLIC_GITHUB_CLIENT_ID:", import.meta.env.ZUDOKU_PUBLIC_GITHUB_CLIENT_ID);
    console.log("ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET:", import.meta.env.ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET ? "***hidden***" : "missing");
    console.log("ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI:", import.meta.env.ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI);
    console.log("All env vars:", import.meta.env);
    console.log("===================================");
  }, []);

  return (
    <div style={{
      position: "fixed",
      bottom: "10px",
      right: "10px",
      background: "rgba(0,0,0,0.8)",
      color: "white",
      padding: "10px",
      borderRadius: "5px",
      fontSize: "12px",
      zIndex: 9999
    }}>
      <div>Client ID: {import.meta.env.ZUDOKU_PUBLIC_GITHUB_CLIENT_ID ? "✓" : "✗"}</div>
      <div>Secret: {import.meta.env.ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET ? "✓" : "✗"}</div>
      <div>Redirect: {import.meta.env.ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI ? "✓" : "✗"}</div>
    </div>
  );
};

