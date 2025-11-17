import {useAuth} from "zudoku/hooks";
import {FormEvent, useState} from "react";
import {Button} from "zudoku/ui/Button";

export const TopNavLoginButton = () => {
    const [showForm, setShowForm] = useState(false);
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const auth = useAuth();

    const handleLogin = (e: FormEvent) => {
        e.preventDefault();

        if (!email) {
            alert("Please enter an email");
            return;
        }

        const userProfile = {
            email,
            name: name || email.split("@")[0],
            picture: `https://ui-avatars.com/api/?name=${encodeURIComponent(name || email)}&background=random`,
            sub: `mock|${Date.now()}`,
            emailVerified: true,
            pictureUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name || email)}&background=random`,
        };

        localStorage.setItem("mock-auth-user", JSON.stringify(userProfile));
        // @ts-ignore
        auth.setLoggedIn({
            profile: userProfile,
            providerData: {mock: true},
        });

        setShowForm(false);
        setEmail("");
        setName("");

        // Check if there's a redirect path stored
        const redirectPath = sessionStorage.getItem("redirectAfterLogin");
        if (redirectPath) {
            sessionStorage.removeItem("redirectAfterLogin");
            window.location.href = redirectPath;
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("mock-auth-user");
        auth.setLoggedOut();
    };

    if (auth.isAuthenticated) {
        return (
            <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                <span style={{fontSize: "14px", color: "var(--foreground)"}}>
                    {auth.profile?.name || auth.profile?.email}
                </span>
                <Button onClick={handleLogout} variant="outline" size="sm">
                    Logout
                </Button>
            </div>
        );
    }

    if (showForm) {
        return (
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(0,0,0,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 9999,
                }}
                onClick={(e) => {
                    if (e.target === e.currentTarget) setShowForm(false);
                }}
            >
                <div
                    style={{
                        background: "var(--background)",
                        color: "var(--foreground)",
                        padding: "30px",
                        borderRadius: "8px",
                        minWidth: "300px",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <h2 style={{marginTop: 0, marginBottom: "20px"}}>Mock Login</h2>
                    <form onSubmit={handleLogin}>
                        <div style={{marginBottom: "15px"}}>
                            <label style={{display: "block", marginBottom: "5px", fontWeight: "bold"}}>
                                Email *
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="user@example.com"
                                required
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid var(--border)",
                                    borderRadius: "4px",
                                    fontSize: "14px",
                                    background: "var(--background)",
                                    color: "var(--foreground)",
                                }}
                            />
                        </div>
                        <div style={{marginBottom: "20px"}}>
                            <label style={{display: "block", marginBottom: "5px", fontWeight: "bold"}}>
                                Name (optional)
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid var(--border)",
                                    borderRadius: "4px",
                                    fontSize: "14px",
                                    background: "var(--background)",
                                    color: "var(--foreground)",
                                }}
                            />
                        </div>
                        <div style={{display: "flex", gap: "10px"}}>
                            <Button type="submit" style={{flex: 1}}>
                                Login
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowForm(false)}
                                style={{flex: 1}}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                    <p style={{marginTop: "15px", fontSize: "12px", opacity: 0.7}}>
                        Enter any email to login (mock authentication)
                    </p>
                </div>
            </div>
        );
    }

    return (
        <Button onClick={() => setShowForm(true)} size="sm">
            Login
        </Button>
    );
};

