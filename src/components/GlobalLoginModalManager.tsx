import React, { useState, useEffect } from 'react';
import { LoginModal } from './LoginModal';

/**
 * Global Login Modal Manager
 * Listens for custom 'openLoginModal' events and manages modal state globally
 */
export const GlobalLoginModalManager: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleOpenModal = () => {
            setIsOpen(true);
        };

        // Listen for custom event from header button
        window.addEventListener('openLoginModal', handleOpenModal);

        return () => {
            window.removeEventListener('openLoginModal', handleOpenModal);
        };
    }, []);

    return <LoginModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
};
