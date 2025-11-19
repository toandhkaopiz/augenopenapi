import React, { useEffect, useState } from 'react';

interface MarkdownTOCProps {
    markdownContent: string;
}

interface TOCItem {
    id: string;
    text: string;
    level: number;
}

export const MarkdownTOC: React.FC<MarkdownTOCProps> = ({ markdownContent }) => {
    const [toc, setToc] = useState<TOCItem[]>([]);
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        // Simple regex to extract headers
        // Matches # Header, ## Header, etc.
        const regex = /^(#{1,3})\s+(.+)$/gm;
        const items: TOCItem[] = [];
        let match;

        while ((match = regex.exec(markdownContent)) !== null) {
            const level = match[1].length;
            const text = match[2].trim();
            const id = text.toLowerCase().replace(/[^\w]+/g, '-');
            items.push({ id, text, level });
        }

        setToc(items);
    }, [markdownContent]);

    const scrollToId = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100; // Header offset
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            setActiveId(id);
        }
    };

    if (toc.length === 0) return null;

    return (
        <aside className="w-64 flex-shrink-0 border-l border-border pl-4 ml-8 hidden lg:block sticky top-24 self-start">
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                On this page
            </h3>
            <nav className="space-y-1">
                {toc.map((item) => (
                    <button
                        key={`${item.id}-${item.text}`}
                        onClick={() => scrollToId(item.id)}
                        className={`block text-sm text-left w-full py-1 transition-colors ${activeId === item.id
                                ? 'text-primary font-medium'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                        style={{ paddingLeft: `${(item.level - 1) * 0.75}rem` }}
                    >
                        {item.text}
                    </button>
                ))}
            </nav>
        </aside>
    );
};
