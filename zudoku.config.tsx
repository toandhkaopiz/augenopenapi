import type {ZudokuConfig} from "zudoku";
import GuidesPage from "./src/GuidesPage";
import { GitHubLoginButton } from "./src/GitHubLoginButton";
import { GitHubCallback } from "./src/GitHubCallback";
import { GitHubRouteGuard } from "./src/GitHubRouteGuard";
import { EnvDebugger } from "./src/EnvDebugger";

const config: ZudokuConfig = {
    // GitHub OAuth Authentication via Auth0 (recommended approach)
    // Note: You can use Auth0 as a proxy for GitHub OAuth
    // Or use custom authentication via plugin
    // For now, we'll use protected routes with custom auth handling
    site: {
        logo: {
            src: {light: "/img.png", dark: "/img.png"},
            alt: "Univapay Logo",
            width: "130px",
        },
    },
    navigation: [
        {
            type: "custom-page",
            path: "/auth/callback",
            element: <GitHubCallback />,
        },
        {
            type: "category",
            items: [
                {
                    type: "custom-page",
                    path: "/guides",
                    element: <GuidesPage/>,
                },
            ],
            label: "Guides and Recipes",
        },
        {
            type: "link",
            to: "/api",
            label: "API Reference (Public)",
        },
        {
            type: "link",
            to: "/api-private",
            label: "API Reference (Private)",
            // This will be hidden in navigation for non-authenticated users
            // but the route protection will redirect them if they try to access directly
        },
        {
            type: "link",
            to: "/faq",
            label: "FAQ",
        },
        {
            type: "link",
            to: "/changelog",
            label: "Changelog",
        },
    ],
    redirects: [{from: "/", to: "/introduction"}],

    apis: [
        {
            type: "file",
            input: "./apis/file1.yaml",
            path: "/api",
        },
        {
            type: "file",
            input: "./apis/file2.yaml",
            path: "/api-private",
        },
    ],
    slots: {
        "head-navigation-end": () => <GitHubLoginButton />,
        "layout-before-head": () => (
            <>
                <GitHubRouteGuard />
                <EnvDebugger />
            </>
        ),
        "footer-before": <div>Custom footer content</div>,
        "page-header": <div>Config header</div>
    },
};
export default config;

