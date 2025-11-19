import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import changelogData from './data/changelog-data.json';
import MarkdownEditor from './components/MarkdownEditor';
import { useAuth } from './authStore';
import { ConfirmationModal } from './components/ConfirmationModal';
import { useTranslation } from 'react-i18next';

interface ChangelogEntry {
    id: string;
    version: string;
    date: string;
    content: string;
}

const ChangelogForm = ({ item, onSubmit, onCancel }: { item?: ChangelogEntry | null, onSubmit: (data: Omit<ChangelogEntry, 'id'>) => void, onCancel: () => void }) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        version: item?.version || '',
        date: item?.date || new Date().toISOString().split('T')[0],
        content: item?.content || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="bg-card rounded-lg shadow-lg border border-border p-6 animate-in fade-in zoom-in duration-300 mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">{item ? t('changelog.editRelease') : t('changelog.newRelease')}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t('changelog.version')}</label>
                        <input
                            type="text"
                            value={formData.version}
                            onChange={(e) => setFormData(prev => ({ ...prev, version: e.target.value }))}
                            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                            placeholder="e.g., 1.2.0"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">{t('changelog.date')}</label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                            required
                        />
                    </div>
                </div>

                <MarkdownEditor
                    value={formData.content}
                    onChange={(val) => setFormData(prev => ({ ...prev, content: val }))}
                    label={t('changelog.releaseNotes')}
                    height="300px"
                />

                <div className="flex justify-end space-x-3 pt-4 border-t border-border">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-foreground bg-secondary hover:bg-secondary/80 rounded-md transition-colors font-medium">
                        {t('changelog.cancel')}
                    </button>
                    <button type="submit" className="px-4 py-2 text-primary-foreground bg-primary hover:bg-primary/90 rounded-md shadow-sm transition-all font-medium">
                        {item ? t('changelog.saveChanges') : t('changelog.publishRelease')}
                    </button>
                </div>
            </form>
        </div>
    );
};

const ChangelogPage = () => {
    const { t } = useTranslation();
    const [items, setItems] = useState<ChangelogEntry[]>(changelogData.changelog);

    // Use global auth state
    const { isAuthenticated: isAdmin } = useAuth();

    const [editingItem, setEditingItem] = useState<ChangelogEntry | null>(null);
    const [isCreating, setIsCreating] = useState(false);

    const handleCreate = (data: Omit<ChangelogEntry, 'id'>) => {
        const newItem = { ...data, id: `v-${Date.now()}` };
        setItems(prev => [newItem, ...prev]);
        setIsCreating(false);
    };

    const handleUpdate = (data: Omit<ChangelogEntry, 'id'>) => {
        if (!editingItem) return;
        setItems(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...data } : item));
        setEditingItem(null);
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
            setIsDeleteModalOpen(false);
            setItemToDelete(null);
        }
    };

    return (
        <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-12 border-b border-border pb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-foreground tracking-tight mb-2">{t('changelog.title')}</h1>
                        <p className="text-muted-foreground">{t('changelog.subtitle')}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        {/* Local login button removed, relying on global header */}

                        {isAdmin && !isCreating && !editingItem && (
                            <button
                                onClick={() => setIsCreating(true)}
                                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium shadow-sm"
                            >
                                + {t('changelog.newRelease')}
                            </button>
                        )}
                    </div>
                </div>

                {(isCreating || editingItem) && (
                    <ChangelogForm
                        item={editingItem}
                        onSubmit={editingItem ? handleUpdate : handleCreate}
                        onCancel={() => { setIsCreating(false); setEditingItem(null); }}
                    />
                )}

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                    {items.map((item) => (
                        <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                <svg className="fill-current text-primary" xmlns="http://www.w3.org/2000/svg" width="12" height="10">
                                    <path fillRule="nonzero" d="M10.422 1.257 4.655 7.025 2.553 4.923A.916.916 0 0 0 1.257 6.22l2.75 2.75a.916.916 0 0 0 1.296 0l6.415-6.416a.916.916 0 0 0-1.296-1.296Z" />
                                </svg>
                            </div>

                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition-all">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="flex items-center space-x-2">
                                            <span className="font-bold text-foreground text-lg">{item.version}</span>
                                            <time className="font-mono text-xs text-muted-foreground">{item.date}</time>
                                        </div>
                                    </div>
                                    {isAdmin && (
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => setEditingItem(item)}
                                                className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors"
                                                title={t('changelog.edit')}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(item.id)}
                                                className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                                                title={t('changelog.delete')}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground">
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{item.content}</ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChangelogPage;
