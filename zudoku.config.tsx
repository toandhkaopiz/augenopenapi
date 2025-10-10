import type {ZudokuConfig} from "zudoku";
import {Slot} from "zudoku/components";
import {ActionButton} from "zudoku/ui/ActionButton";
import GuidesPage from "./src/GuidesPage";

const config: ZudokuConfig = {
    site: {
        logo: {
            src: {light: "/img.png", dark: "/img.png"},
            alt: "Univapay Lgo",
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
            type: "category",
            label: "Documentation",
            items: [
                {
                    type: "category",
                    label: "Getting Started",
                    icon: "sparkles",
                    items: [
                        "/introduction",
                        {
                            type: "link",
                            icon: "folder-cog",
                            badge: {
                                label: "New",
                                color: "purple",
                            },
                            label: "API Reference",
                            to: "/api",
                        },
                    ],
                },
                {
                    type: "category",
                    label: "Useful Links",
                    collapsible: false,
                    icon: "link",
                    items: [
                        {
                            type: "link",
                            icon: "book",
                            label: "Zudoku Docs",
                            to: "https://zudoku.dev/docs/",
                        },
                    ],
                },
            ],
        },
        {
            type: "link",
            to: "/api",
            label: "API Reference",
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
            input: "./apis/openapi.yaml",
            path: "/api",
        },
    ],
    slots: {
        "head-navigation-end": () => (
            <div>
                <Slot.Source name="head-navigation-start" type="append">
                    <ActionButton>Login</ActionButton>
                </Slot.Source>
            </div>
        ),
        "footer-before": <div>Custom footer content</div>,
        "page-header": <div>Config header</div>
    },
};
export default config;
