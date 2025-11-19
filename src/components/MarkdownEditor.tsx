import React, { Suspense } from 'react';

const MDEditor = React.lazy(() =>
    Promise.all([
        import('@uiw/react-md-editor'),
        import('@uiw/react-md-editor/markdown-editor.css'),
        import('@uiw/react-markdown-preview/markdown.css')
    ]).then(([module]) => module)
);

interface MarkdownEditorProps {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    height?: string;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange, label = "Markdown Content", height = "400px" }) => {
    // Extract numeric height if possible, default to 400
    const numericHeight = parseInt(height.replace('px', '')) || 400;

    return (
        <div className="flex flex-col gap-2">
            {label && <span className="text-sm font-medium text-foreground">{label}</span>}
            <div className="rounded-md overflow-hidden border border-border shadow-sm" data-color-mode="light">
                <Suspense fallback={<div className="h-[400px] w-full bg-muted animate-pulse rounded-md" />}>
                    <MDEditor
                        value={value}
                        onChange={(val) => onChange(val || '')}
                        height={numericHeight}
                        preview="live"
                        className="!bg-background !text-foreground"
                        textareaProps={{
                            placeholder: 'Start writing your markdown here...'
                        }}
                    />
                </Suspense>
            </div>
        </div>
    );
};

export default MarkdownEditor;
