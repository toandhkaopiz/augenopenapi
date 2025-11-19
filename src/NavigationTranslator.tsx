import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/**
 * Component that translates navigation items based on current language
 * This updates the navigation labels dynamically when language changes
 */
export const NavigationTranslator = () => {
    const { t, i18n } = useTranslation();

    useEffect(() => {
        // Map of original English text to translation keys
        const navigationKeys: { [key: string]: string } = {
            "Home": "navigation.home",
            "API Reference": "navigation.apiReference",
            "API Reference (English)": "navigation.apiReferenceEnglish",
            "API Reference (日本語)": "navigation.apiReferenceJapanese",
            "Guides and Recipes": "navigation.guides",
            "FAQ": "navigation.faq",
            "Changelog": "navigation.changelog",
        };

        // Find all navigation links and update their text
        const updateNavigationLabels = () => {
            // Multiple attempts with delays to catch dynamically rendered navigation
            const attempts = [0, 100, 300, 500];

            attempts.forEach(delay => {
                setTimeout(() => {
                    // Try various selectors for Zudoku's navigation structure
                    const selectors = [
                        'nav a',
                        'header nav a',
                        '[role="navigation"] a',
                        'nav [role="menuitem"]',
                        'header a[href^="/"]'
                    ];

                    selectors.forEach(selector => {
                        const navLinks = document.querySelectorAll(selector);

                        navLinks.forEach((link) => {
                            const element = link as HTMLElement;
                            const currentText = element.textContent?.trim();

                            // Store original English text on first encounter
                            if (!element.dataset.originalText && currentText) {
                                // Check if this is one of our navigation items
                                if (navigationKeys[currentText]) {
                                    element.dataset.originalText = currentText;
                                    element.dataset.translationKey = navigationKeys[currentText];
                                }
                            }

                            // If we have a translation key stored, use it to get the current translation
                            const translationKey = element.dataset.translationKey;
                            if (translationKey) {
                                const translatedText = t(translationKey);

                                // Only update if the text is different
                                if (currentText !== translatedText) {
                                    // Try to find and update text nodes
                                    const walker = document.createTreeWalker(
                                        element,
                                        NodeFilter.SHOW_TEXT,
                                        null
                                    );

                                    let textNode = walker.nextNode();
                                    let updated = false;

                                    while (textNode && !updated) {
                                        const nodeText = textNode.textContent?.trim();
                                        // Update if this text node contains the navigation text
                                        if (nodeText && (nodeText === currentText ||
                                            nodeText === element.dataset.originalText ||
                                            Object.keys(navigationKeys).includes(nodeText) ||
                                            // Check if it's a known translation
                                            nodeText === t('navigation.home') ||
                                            nodeText === t('navigation.apiReference') ||
                                            nodeText === t('navigation.apiReferenceEnglish') ||
                                            nodeText === t('navigation.apiReferenceJapanese') ||
                                            nodeText === t('navigation.guides') ||
                                            nodeText === t('navigation.faq') ||
                                            nodeText === t('navigation.changelog'))) {
                                            textNode.textContent = translatedText;
                                            updated = true;
                                        }
                                        textNode = walker.nextNode();
                                    }

                                    // Fallback: if no text nodes found, update element directly
                                    if (!updated && element.childNodes.length === 1 &&
                                        element.childNodes[0].nodeType === Node.TEXT_NODE) {
                                        element.textContent = translatedText;
                                    }
                                }
                            } else if (currentText && navigationKeys[currentText]) {
                                // First time encountering this element with a known key
                                element.dataset.originalText = currentText;
                                element.dataset.translationKey = navigationKeys[currentText];
                                const translatedText = t(navigationKeys[currentText]);

                                if (currentText !== translatedText) {
                                    const walker = document.createTreeWalker(
                                        element,
                                        NodeFilter.SHOW_TEXT,
                                        null
                                    );

                                    let textNode = walker.nextNode();
                                    while (textNode) {
                                        if (textNode.textContent?.trim() === currentText) {
                                            textNode.textContent = translatedText;
                                            break;
                                        }
                                        textNode = walker.nextNode();
                                    }
                                }
                            }
                        });
                    });
                }, delay);
            });
        };

        // Update on mount and language change
        updateNavigationLabels();

        // Also observe DOM changes in case navigation is rendered dynamically
        const observer = new MutationObserver(() => {
            updateNavigationLabels();
        });

        const targetNodes = [
            document.querySelector('nav'),
            document.querySelector('header'),
            document.body
        ].filter(Boolean) as Element[];

        targetNodes.forEach(node => {
            observer.observe(node, {
                childList: true,
                subtree: true,
            });
        });

        return () => {
            observer.disconnect();
        };
    }, [t, i18n.language]); // Re-run when language changes

    return null;
};

