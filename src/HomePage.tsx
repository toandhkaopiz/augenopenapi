import {Head} from "zudoku/components";
import {useAuth} from "zudoku/hooks";

export const HomePage = () => {
    const auth = useAuth();
    const isAuthenticated = auth?.isAuthenticated ?? false;

    return (
        <section className="">
            <Head>
                <title>Home Page</title>
            </Head>

            <h3>Private Dashboard</h3>

            {isAuthenticated ? (
                <div>
                    <p>✅ Welcome {auth.profile?.name || auth.profile?.email || 'User'}! You have access to private APIs and features.</p>
                    <div style={{marginTop: '20px'}}>
                        <h4>Access Private Resources:</h4>
                        <ul style={{listStyle: 'disc', marginLeft: '20px'}}>
                            <li>
                                <a href="/private-api" style={{color: '#0066cc', textDecoration: 'underline'}}>
                                    Private API (OpenAPI 2.0 Spec)
                                </a>
                            </li>
                            <li>
                                <a href="/platform-only-api" style={{color: '#0066cc', textDecoration: 'underline'}}>
                                    Platform Custom Page
                                </a>
                            </li>
                            <li>
                                <a href="/private" style={{color: '#0066cc', textDecoration: 'underline'}}>
                                    Additional Private Page
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            ) : (
                <div>
                    <p>🔒 Please log in to access private APIs and features.</p>
                    <p style={{marginTop: '10px', color: '#666'}}>
                        Once authenticated, you'll be able to view:
                    </p>
                    <ul style={{listStyle: 'disc', marginLeft: '20px', color: '#666'}}>
                        <li>Private API Documentation (openapi2.yaml)</li>
                        <li>Platform-specific custom pages</li>
                        <li>Secure API endpoints and features</li>
                    </ul>
                </div>
            )}
            {/*<Button>Logout</Button>*/}
        </section>
    );
};
