import React, { useState, useRef } from 'react';
import { Markdown } from 'zudoku/components';
import {
    Bold,
    Italic,
    Heading,
    List,
    Link as LinkIcon,
    Image as ImageIcon,
    Code,
    Quote
} from 'lucide-react';

interface MarkdownEditorProps {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    height?: string;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange, label = "Markdown Content", height = "400px" }) => {
    const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const numericHeight = parseInt(height.replace('px', '')) || 400;

    const insertMarkdown = (prefix: string, suffix: string = '') => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const selectedText = text.substring(start, end);

        const newText = text.substring(0, start) + prefix + selectedText + suffix + text.substring(end);

        onChange(newText);

        // Restore focus and selection
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + prefix.length, end + prefix.length);
        }, 0);
    };

    const ToolbarButton = ({ icon: Icon, onClick, title }: { icon: any, onClick: () => void, title: string }) => (
        <button
            type="button"
            onClick={onClick}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
            title={title}
        >
            <Icon size={16} />
        </button>
    );

    return (
        <div className="flex flex-col gap-2">
            {label && <span className="text-sm font-medium text-foreground">{label}</span>}
            <div className="rounded-md overflow-hidden border border-border shadow-sm bg-background flex flex-col" style={{ height: numericHeight }}>
                <div className="flex items-center justify-between border-b border-border bg-muted/30 px-2 py-1">
                    <div className="flex items-center gap-1">
                        <ToolbarButton icon={Bold} onClick={() => insertMarkdown('**', '**')} title="Bold" />
                        <ToolbarButton icon={Italic} onClick={() => insertMarkdown('*', '*')} title="Italic" />
                        <ToolbarButton icon={Heading} onClick={() => insertMarkdown('### ')} title="Heading" />
                        <div className="w-px h-4 bg-border mx-1" />
                        <ToolbarButton icon={List} onClick={() => insertMarkdown('- ')} title="List" />
                        <ToolbarButton icon={Quote} onClick={() => insertMarkdown('> ')} title="Quote" />
                        <ToolbarButton icon={Code} onClick={() => insertMarkdown('```\n', '\n```')} title="Code Block" />
                        <div className="w-px h-4 bg-border mx-1" />
                        <ToolbarButton icon={LinkIcon} onClick={() => insertMarkdown('[', '](url)')} title="Link" />
                        <ToolbarButton icon={ImageIcon} onClick={() => insertMarkdown('![', '](url)')} title="Image" />
                    </div>
                    <div className="flex bg-muted rounded-md p-0.5">
                        <button
                            type="button"
                            onClick={() => setActiveTab('write')}
                            className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${activeTab === 'write'
                                    ? 'bg-background text-foreground shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Write
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('preview')}
                            className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${activeTab === 'preview'
                                    ? 'bg-background text-foreground shadow-sm'
                                    : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Preview
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-hidden relative">
                    {activeTab === 'write' ? (
                        <textarea
                            ref={textareaRef}
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            className="w-full h-full p-4 resize-none bg-background text-foreground focus:outline-none font-mono text-sm"
                            placeholder="Start writing your markdown here..."
                        />
                    ) : (
                        <div className="w-full h-full overflow-auto p-4 bg-background prose prose-sm max-w-none dark:prose-invert">
                            <Markdown content={value || '*No content*'} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MarkdownEditor;
