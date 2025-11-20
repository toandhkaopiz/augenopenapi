import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface QnAItem {
    id: string;
    category: string;
    question: { en: string; jp: string } | string;
    answer: { en: string; jp: string } | string;
}

import { useTranslation } from 'react-i18next';

interface QnASidebarProps {
    categories: string[];
    groupedItems: { [key: string]: QnAItem[] };
    selectedItem: QnAItem | null;
    onSelect: (item: QnAItem) => void;
}

export const QnASidebar: React.FC<QnASidebarProps> = ({ categories, groupedItems, selectedItem, onSelect }) => {
    const { i18n } = useTranslation();
    const [collapsedCategories, setCollapsedCategories] = React.useState<Set<string>>(new Set());

    const getLocalizedQuestion = (question: { en: string; jp: string } | string) => {
        if (typeof question === 'string') return question;
        return question[i18n.language as 'en' | 'jp'] || question['en'] || '';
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
                                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary uppercase tracking-wider transition-colors select-none">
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
                                                    className={`w-full text-left px-2 py-1.5 text-sm rounded-md transition-colors ${isSelected
                                                        ? 'bg-primary/10 text-primary font-medium'
                                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                                                        }`}
                                                >
                                                    {getLocalizedQuestion(item.question)}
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
