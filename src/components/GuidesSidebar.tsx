import React from 'react';
import { BookOpen, Terminal, ChevronDown, ChevronRight } from 'lucide-react';

interface GuideRecipe {
    id: string;
    category: string;
    type: 'guide' | 'recipe';
    title: { en: string; jp: string } | string;
    content: { en: string; jp: string } | string;
    imageUrl?: string;
}

import { useTranslation } from 'react-i18next';

interface GuidesSidebarProps {
    categories: string[];
    groupedItems: { [key: string]: GuideRecipe[] };
    selectedItem: GuideRecipe | null;
    onSelect: (item: GuideRecipe) => void;
}

export const GuidesSidebar: React.FC<GuidesSidebarProps> = ({ categories, groupedItems, selectedItem, onSelect }) => {
    const { i18n } = useTranslation();
    const [collapsedCategories, setCollapsedCategories] = React.useState<Set<string>>(new Set());

    const getLocalizedTitle = (title: { en: string; jp: string } | string) => {
        if (typeof title === 'string') return title;
        return title[i18n.language as 'en' | 'jp'] || title['en'] || '';
    };

    const toggleCategory = (category: string) => {
        const newCollapsed = new Set(collapsedCategories);
        if (newCollapsed.has(category)) {
            newCollapsed.delete(category);
        } else {
            newCollapsed.add(category);
        }
        setCollapsedCategories(newCollapsed);
    };

    return (
        <nav className="w-64 flex-shrink-0 border-r border-border pr-4 mr-8 hidden md:block sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="space-y-6">
                {categories.map((category) => {
                    const isCollapsed = collapsedCategories.has(category);
                    return (
                        <div key={category}>
                            <button
                                onClick={() => toggleCategory(category)}
                                className="flex items-center w-full text-left mb-2 px-2 group hover:bg-muted/50 rounded-md py-1 transition-colors"
                            >
                                <span className="text-muted-foreground group-hover:text-foreground transition-colors mr-2">
                                    {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                                </span>
                                <h3 className="text-xs font-bold text-muted-foreground group-hover:text-foreground uppercase tracking-wider transition-colors select-none">
                                    {category}
                                </h3>
                            </button>

                            {!isCollapsed && (
                                <ul className="space-y-1 animate-in slide-in-from-top-1 fade-in duration-200">
                                    {groupedItems[category]?.map((item) => {
                                        const isSelected = selectedItem?.id === item.id;
                                        return (
                                            <li key={item.id}>
                                                <button
                                                    onClick={() => onSelect(item)}
                                                    className={`w-full text-left px-3 py-2 text-sm rounded-md transition-all flex items-center gap-3 group ${isSelected
                                                        ? 'bg-primary/10 text-primary font-medium'
                                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                                                        }`}
                                                >
                                                    <span className={`flex-shrink-0 transition-colors ${isSelected ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`}>
                                                        {item.type === 'guide' ? <BookOpen size={16} /> : <Terminal size={16} />}
                                                    </span>
                                                    <span className="truncate">{getLocalizedTitle(item.title)}</span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    );
                })}
            </div>
        </nav>
    );
};
