import React, { useState, useEffect } from 'react';
import { Plus, Check } from 'lucide-react';

interface CategorySelectProps {
    categories: string[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export const CategorySelect: React.FC<CategorySelectProps> = ({ categories, value, onChange, placeholder = "Select a category" }) => {
    const [isCreating, setIsCreating] = useState(false);
    const [newValue, setNewValue] = useState('');

    // Reset creating state if value matches an existing category
    useEffect(() => {
        if (categories.includes(value)) {
            setIsCreating(false);
        } else if (value) {
            // If value exists but not in categories, we are likely in "custom" mode implicitly
            // But for UI consistency, let's check if we should show the input
            if (!isCreating) setIsCreating(true);
            setNewValue(value);
        }
    }, [value, categories]);

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        if (val === '__NEW__') {
            setIsCreating(true);
            setNewValue('');
            onChange('');
        } else {
            setIsCreating(false);
            onChange(val);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setNewValue(val);
        onChange(val);
    };

    const handleCancelCreate = () => {
        setIsCreating(false);
        setNewValue('');
        // Revert to first category or empty if available, or keep current if valid?
        // Simplest is to just clear or pick first.
        onChange(categories[0] || '');
    };

    if (isCreating) {
        return (
            <div className="flex gap-2 items-center animate-in fade-in zoom-in-95 duration-200">
                <div className="relative flex-grow">
                    <input
                        type="text"
                        value={newValue}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-input transition-all outline-none pr-10"
                        placeholder="Enter new category name..."
                        autoFocus
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground">
                        <Plus size={16} />
                    </div>
                </div>
                <button
                    type="button"
                    onClick={handleCancelCreate}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    title="Cancel creating new category"
                >
                    Cancel
                </button>
            </div>
        );
    }

    return (
        <div className="relative">
            <select
                value={value}
                onChange={handleSelectChange}
                className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-input transition-all outline-none appearance-none"
            >
                <option value="" disabled>{placeholder}</option>
                {categories.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}
                <option disabled>──────────</option>
                <option value="__NEW__" className="font-medium text-primary">
                    + Create New Category
                </option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-muted-foreground">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        </div>
    );
};
