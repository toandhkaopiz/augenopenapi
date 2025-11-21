import type { ZudokuConfig } from "zudoku";
import ChangelogPage from './src/ChangelogPage';
import GuidesPage from "./src/GuidesPage";
import QnAPage from "./src/QnAPage";
import { HomePage } from "./src/HomePage";
import { MockLoginButton } from "./src/MockLoginButton";
import { EnvDebugger } from "./src/EnvDebugger";
import { AskAIButton } from "./src/components/AskAI";
import { GlobalAIModalManager } from "./src/components/GlobalAIModalManager";
import { GlobalLoginModalManager } from "./src/components/GlobalLoginModalManager";
import { LanguageSwitcher } from "./src/components/LanguageSwitcher";
import './src/i18n';
import { NavigationTranslator } from "./src/NavigationTranslator"; // Initialize i18n

const config: ZudokuConfig = {
    basePath: "/augenopenapi",
    site: {
        logo: {
            src: { light: "/logo-light.svg", dark: "/logo-dark.svg" },
            alt: "Univapay Logo",
            width: "200px",
        },
    },
    navigation: [
        {
            type: "custom-page",
            path: "/",
            element: <HomePage />,
            label: "Home",
        },
        {
            type: "link",
            to: "/api/food-delivery",
            label: "Food Delivery",
        },
        {
            type: "link",
            to: "/api/social-media",
            label: "Social Media",
        },
        {
            type: "link",
            to: "/api/storefront",
            label: "Storefront",
        },
        {
            type: "custom-page",
            path: "/guides",
            element: <GuidesPage />,
            label: "Guides and Recipes",
        },
        {
            type: "custom-page",
            path: "/faq",
            element: <QnAPage />,
            label: "FAQ",
        },
        {
            type: "custom-page",
            path: "/changelog",
            element: <ChangelogPage />,
            label: "Changelog",
        },
    ],


    apis: [
        {
            type: "file",
            input: "./apis/food-delivery.en.yaml",
            path: "/api/food-delivery",
            options: {
                showVersionSelect: "if-available", // Control version selector visibility
            },
        },
        {
            type: "file",
            input: "./apis/social-media.en.yaml",
            path: "/api/social-media",
            options: {
                showVersionSelect: "if-available", // Control version selector visibility
            },
        },
        {
            type: "file",
            input: "./apis/storefront.en.yaml",
            path: "/api/storefront",
            options: {
                showVersionSelect: "if-available", // Control version selector visibility
            },
        }
    ],
    slots: {
        "head-navigation-start": () => (
            <div className="flex items-center gap-4 ml-4">
                <LanguageSwitcher />
            </div>
        ),
        "head-navigation-end": () => (
            <div className="flex items-center gap-6">
                <AskAIButton onClick={() => {
                    window.dispatchEvent(new CustomEvent('openAIModal'));
                }} />
                <MockLoginButton />
            </div>
        ),
        "layout-before-head": () => (
            <>
                <NavigationTranslator />
                <GlobalLoginModalManager />
                <GlobalAIModalManager />
            </>
        ),
    },
};
export default config;
