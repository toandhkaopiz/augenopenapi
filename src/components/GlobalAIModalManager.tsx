import React, { useState, useEffect } from 'react';
import { AskAIModal } from './AskAI';

/**
 * Global AI Modal Manager
 * Listens for custom 'openAIModal' events and manages modal state globally
 * This allows the Ask AI button in the header to work from any page
 */
export const GlobalAIModalManager: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleOpenModal = () => {
            setIsOpen(true);
        };

        // Listen for custom event from header button
        window.addEventListener('openAIModal', handleOpenModal);

        return () => {
            window.removeEventListener('openAIModal', handleOpenModal);
        };
    }, []);

    return <AskAIModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
};
