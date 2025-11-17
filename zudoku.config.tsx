import type {ZudokuConfig} from "zudoku";
import GuidesPage from "./src/GuidesPage";
import {TopNavLoginButton} from "./src/TopNavLoginButton";
import {AuthInitializer} from "./src/AuthInitializer";
import {ConditionalNavHider} from "./src/ConditionalNavItems";
import {RouteGuard} from "./src/RouteGuard";

const config: ZudokuConfig = {
    // Using custom mock authentication (no OAuth required)
    // Auth is handled via MockLoginButton component and localStorage
    site: {
        logo: {
            src: {light: "/img.png", dark: "/img.png"},
            alt: "Univapay Logo",
            width: "130px",
        },
    },
    navigation: [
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
        "head-navigation-end": () => <TopNavLoginButton />,
        "layout-before-head": () => (
            <>
                <AuthInitializer />
                <ConditionalNavHider />
                <RouteGuard />
            </>
        ),
        "footer-before": <div>Custom footer content</div>,
        "page-header": <div>Config header</div>
    },
};
export default config;

