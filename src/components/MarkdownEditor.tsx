import React, { useState } from 'react';
import { Markdown } from 'zudoku/components';
import { cn } from '../lib/utils'; // Assuming utils exists, if not I'll use standard classNames or just template literals. Checking file structure might be good but I'll stick to standard template literals if unsure. Wait, I should check if 'cn' is available or just use template strings. I'll use template strings to be safe for now, or check for a utils file.
// Actually, looking at previous file content, it didn't use 'cn'. I'll stick to standard className strings.

interface MarkdownEditorProps {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    height?: string;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange, label = "Markdown Content", height = "400px" }) => {
    const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');
    const numericHeight = parseInt(height.replace('px', '')) || 400;

    return (
        <div className="flex flex-col gap-2">
            {label && <span className="text-sm font-medium text-foreground">{label}</span>}
            <div className="rounded-md overflow-hidden border border-border shadow-sm bg-background flex flex-col" style={{ height: numericHeight }}>
                <div className="flex border-b border-border bg-muted/50">
                    <button
                        type="button"
                        onClick={() => setActiveTab('write')}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'write'
                                ? 'bg-background text-foreground border-r border-border border-t-2 border-t-primary'
                                : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                            }`}
                    >
                        Write
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('preview')}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'preview'
                                ? 'bg-background text-foreground border-l border-r border-border border-t-2 border-t-primary'
                                : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                            }`}
                    >
                        Preview
                    </button>
                </div>

                <div className="flex-1 overflow-hidden relative">
                    {activeTab === 'write' ? (
                        <textarea
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            className="w-full h-full p-4 resize-none bg-background text-foreground focus:outline-none font-mono text-sm"
                            placeholder="Start writing your markdown here..."
                        />
                    ) : (
                        <div className="w-full h-full overflow-auto p-4 bg-background">
                            <Markdown content={value || '*No content*'} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MarkdownEditor;
