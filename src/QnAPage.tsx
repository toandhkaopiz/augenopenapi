import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import qnaData from './data/qna-data.json';
import MarkdownEditor from './components/MarkdownEditor';
import { useAuth } from './authStore';
import { QnASidebar } from './components/QnASidebar';
import { MarkdownTOC } from './components/MarkdownTOC';
import { CategorySelect } from './components/CategorySelect';
import { ConfirmationModal } from './components/ConfirmationModal';
import { useTranslation } from 'react-i18next';

interface QnAItem {
    id: string;
    category: string;
    question: { en: string; jp: string } | string;
    answer: { en: string; jp: string } | string;
}

import { translateText } from './services/aiService';
import { Sparkles } from 'lucide-react';

const QnAFormModal = ({ item, categories, onSubmit, onCancel }: { item?: QnAItem | null; categories: string[]; onSubmit: (data: Omit<QnAItem, 'id'>) => void; onCancel: () => void }) => {
    const { t } = useTranslation();

    // Helper to safely get string value from potentially bilingual field
    const getInitialValue = (field: { en: string; jp: string } | string | undefined, lang: 'en' | 'jp') => {
        if (!field) return '';
        if (typeof field === 'string') return lang === 'en' ? field : '';
        return field[lang] || '';
    };

    const [formData, setFormData] = useState({
        category: item?.category || categories[0] || '',
        questionEn: getInitialValue(item?.question, 'en'),
        questionJp: getInitialValue(item?.question, 'jp'),
        answerEn: getInitialValue(item?.answer, 'en'),
        answerJp: getInitialValue(item?.answer, 'jp')
    });

    const [activeTab, setActiveTab] = useState<'en' | 'jp'>('en');
    const [isTranslating, setIsTranslating] = useState(false);

    const handleTranslate = async () => {
        setIsTranslating(true);
        try {
            if (activeTab === 'en') {
                // Translate EN -> JP
                const questionJp = await translateText(formData.questionEn, 'en', 'jp');
                const answerJp = await translateText(formData.answerEn, 'en', 'jp');
                setFormData(prev => ({ ...prev, questionJp, answerJp }));
                setActiveTab('jp');
            } else {
                // Translate JP -> EN
                const questionEn = await translateText(formData.questionJp, 'jp', 'en');
                const answerEn = await translateText(formData.answerJp, 'jp', 'en');
                setFormData(prev => ({ ...prev, questionEn, answerEn }));
                setActiveTab('en');
            }
        } catch (error) {
            console.error("Translation failed", error);
        } finally {
            setIsTranslating(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            category: formData.category,
            question: { en: formData.questionEn, jp: formData.questionJp },
            answer: { en: formData.answerEn, jp: formData.answerJp }
        });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-card rounded-xl shadow-2xl border border-border w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 flex flex-col">
                <div className="p-6 border-b border-border flex justify-between items-center sticky top-0 bg-card z-10">
                    <h2 className="text-2xl font-semibold text-foreground">
                        {item ? t('qna.editQuestion') : t('qna.addQuestion')}
                    </h2>
                    <button onClick={onCancel} className="text-muted-foreground hover:text-foreground">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6 flex-1 overflow-y-auto">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t('qna.category')} *</label>
                        <CategorySelect
                            categories={categories}
                            value={formData.category}
                            onChange={(val) => setFormData(prev => ({ ...prev, category: val }))}
                        />
                    </div>

                    {/* Language Tabs & Translation */}
                    <div className="flex items-center justify-between border-b border-border mb-4">
                        <div className="flex space-x-1">
                            <button
                                type="button"
                                onClick={() => setActiveTab('en')}
                                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${activeTab === 'en'
                                    ? 'bg-primary/10 text-primary border-b-2 border-primary'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
                            >
                                English
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab('jp')}
                                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${activeTab === 'jp'
                                    ? 'bg-primary/10 text-primary border-b-2 border-primary'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
                            >
                                Japanese
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleTranslate}
                            disabled={isTranslating}
                            className="group relative flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-full shadow-md transition-all hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            {isTranslating ? (
                                <span className="animate-spin">⏳</span>
                            ) : (
                                <Sparkles size={16} className="animate-pulse" />
                            )}
                            <span className="relative">
                                {t('common.translateTo')} {activeTab === 'en' ? 'Japanese' : 'English'}
                            </span>
                        </button>
                    </div>

                    <div className={activeTab === 'en' ? 'block' : 'hidden'}>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">{t('qna.question')} (EN) *</label>
                                <input
                                    type="text"
                                    value={formData.questionEn}
                                    onChange={(e) => setFormData(prev => ({ ...prev, questionEn: e.target.value }))}
                                    className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-input transition-all outline-none"
                                    placeholder={t('qna.questionPlaceholder')}
                                    required={activeTab === 'en'}
                                />
                            </div>
                            <MarkdownEditor
                                value={formData.answerEn}
                                onChange={(val) => setFormData(prev => ({ ...prev, answerEn: val }))}
                                label={`${t('qna.answer')} (EN) *`}
                                height="300px"
                            />
                        </div>
                    </div>

                    <div className={activeTab === 'jp' ? 'block' : 'hidden'}>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">{t('qna.question')} (JP) *</label>
                                <input
                                    type="text"
                                    value={formData.questionJp}
                                    onChange={(e) => setFormData(prev => ({ ...prev, questionJp: e.target.value }))}
                                    className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-input transition-all outline-none"
                                    placeholder="e.g., 支払い統合の設定"
                                    required={activeTab === 'jp'}
                                />
                            </div>
                            <MarkdownEditor
                                value={formData.answerJp}
                                onChange={(val) => setFormData(prev => ({ ...prev, answerJp: val }))}
                                label={`${t('qna.answer')} (JP) *`}
                                height="300px"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-border">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 text-foreground bg-secondary hover:bg-secondary/80 rounded-md transition-colors font-medium"
                        >
                            {t('qna.cancel')}
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-primary-foreground bg-primary hover:bg-primary/90 rounded-md shadow-sm transition-all font-medium"
                        >
                            {item ? t('qna.save') : t('qna.addQuestion')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const QnAPage = () => {
    const { t, i18n } = useTranslation();
    const [items, setItems] = useState<QnAItem[]>(qnaData?.qna || []);
    const [selectedItem, setSelectedItem] = useState<QnAItem | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<QnAItem | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { isAuthenticated: isAdmin } = useAuth();

    // Initialize selected item
    useEffect(() => {
        if (items && items.length > 0 && !selectedItem) {
            setSelectedItem(items[0]);
        }
    }, [items, selectedItem]);

    // Get unique categories
    const categories = Array.from(new Set(items.map(item => item.category)));

    // Group items by category
    const groupedItems = categories.reduce((acc, category) => {
        acc[category] = items.filter(item => item.category === category);
        return acc;
    }, {} as { [key: string]: QnAItem[] });

    const getLocalizedContent = (content: { en: string; jp: string } | string) => {
        if (typeof content === 'string') return content;
        return content[i18n.language as 'en' | 'jp'] || content['en'] || '';
    };

    const filteredItems = items.filter(item =>
        getLocalizedContent(item.question).toLowerCase().includes(searchQuery.toLowerCase()) ||
        getLocalizedContent(item.answer).toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // If searching, show a flat list or filter the sidebar?
    // For now, let's filter the sidebar items but keep the layout.
    // If search query exists, we might want to show a search results view instead.
    // But to keep it simple and consistent, let's just filter the groupedItems passed to sidebar.

    const displayGroupedItems = searchQuery ?
        categories.reduce((acc, category) => {
            const filtered = items.filter(item =>
                item.category === category &&
                (getLocalizedContent(item.question).toLowerCase().includes(searchQuery.toLowerCase()) ||
                    getLocalizedContent(item.answer).toLowerCase().includes(searchQuery.toLowerCase()))
            );
            if (filtered.length > 0) acc[category] = filtered;
            return acc;
        }, {} as { [key: string]: QnAItem[] })
        : groupedItems;

    const displayCategories = searchQuery ? Object.keys(displayGroupedItems) : categories;

    const handleCreate = () => {
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const handleEdit = (item: QnAItem) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);

    const handleDeleteClick = (id: string) => {
        setItemToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            setItems(prev => prev.filter(item => item.id !== itemToDelete));
            if (selectedItem?.id === itemToDelete) {
                setSelectedItem(null);
            }
            setIsDeleteModalOpen(false);
            setItemToDelete(null);
        }
    };

    const handleSubmit = (data: Omit<QnAItem, 'id'>) => {
        if (editingItem) {
            setItems(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...data } : item));
            setSelectedItem({ ...editingItem, ...data }); // Update current view if editing it
        } else {
            const newItem = { ...data, id: `qna-${Date.now()}` };
            setItems(prev => [...prev, newItem]);
            setSelectedItem(newItem); // Select the new item
        }
        setIsModalOpen(false);
        setEditingItem(null);
    };

    // Custom renderer to add IDs to headings for TOC
    const components = {
        h1: ({ ...props }) => {
            const id = props.children?.toString().toLowerCase().replace(/[^\w]+/g, '-') || '';
            return <h1 id={id} className="scroll-mt-24" {...props} />;
        },
        h2: ({ ...props }) => {
            const id = props.children?.toString().toLowerCase().replace(/[^\w]+/g, '-') || '';
            return <h2 id={id} className="scroll-mt-24" {...props} />;
        },
        h3: ({ ...props }) => {
            const id = props.children?.toString().toLowerCase().replace(/[^\w]+/g, '-') || '';
            return <h3 id={id} className="scroll-mt-24" {...props} />;
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-border pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground tracking-tight mb-2">
                            {t('qna.title')}
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            {t('qna.subtitle')}
                        </p>
                    </div>
                    <div className="flex items-center space-x-4 w-full md:w-auto">
                        <div className="relative flex-grow md:flex-grow-0 md:w-64">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border border-input rounded-md leading-5 bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-input transition-all shadow-sm"
                                placeholder={`${t('common.search')} questions...`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        {isAdmin && (
                            <button
                                onClick={handleCreate}
                                className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring shadow-sm transition-all whitespace-nowrap"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                                {t('qna.addQuestion')}
                            </button>
                        )}
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="flex items-start">
                    {/* Left Sidebar */}
                    <QnASidebar
                        categories={displayCategories}
                        groupedItems={displayGroupedItems}
                        selectedItem={selectedItem}
                        onSelect={setSelectedItem}
                    />

                    {/* Center Content */}
                    <main className="flex-1 min-w-0 px-4 md:px-8">
                        {selectedItem ? (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                        {selectedItem.category}
                                    </span>
                                    {isAdmin && (
                                        <div className="flex items-center space-x-2 ml-auto">
                                            <button
                                                onClick={() => handleEdit(selectedItem)}
                                                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center"
                                            >
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                </svg>
                                                {t('qna.edit')}
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(selectedItem.id)}
                                                className="text-sm text-muted-foreground hover:text-destructive transition-colors flex items-center"
                                            >
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                                {t('qna.delete')}
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <h1 className="text-4xl font-bold text-foreground tracking-tight mb-8">
                                    {getLocalizedContent(selectedItem.question)}
                                </h1>

                                <div className="prose prose-lg dark:prose-invert max-w-none">
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        components={components}
                                    >
                                        {getLocalizedContent(selectedItem.answer)}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-muted/20 rounded-lg border border-dashed border-border">
                                <p className="text-muted-foreground text-lg">{t('qna.selectQuestion')}</p>
                            </div>
                        )}
                    </main>

                    {/* Right Sidebar (TOC) */}
                    {selectedItem && (
                        <MarkdownTOC markdownContent={getLocalizedContent(selectedItem.answer)} />
                    )}
                </div>
            </div>

            {/* Modal Form */}
            {isModalOpen && (
                <QnAFormModal
                    item={editingItem}
                    categories={categories}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsModalOpen(false)}
                />
            )}

            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                title={t('qna.deleteTitle')}
                message={t('qna.deleteMessage')}
                confirmText={t('qna.delete')}
                isDestructive={true}
                onConfirm={handleConfirmDelete}
                onCancel={() => setIsDeleteModalOpen(false)}
            />
        </div>
    );
};

export default QnAPage;
