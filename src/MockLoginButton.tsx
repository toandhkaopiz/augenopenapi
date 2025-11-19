import React from 'react';
import { useAuth } from './authStore';
import { useTranslation } from 'react-i18next';

export const MockLoginButton = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const { t } = useTranslation();

    const handleLoginClick = () => {
        // Dispatch custom event to open global login modal
        window.dispatchEvent(new CustomEvent('openLoginModal'));
    };

    if (isAuthenticated) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">
                    {t('auth.hi')}, {user?.username}
                </span>
                <button
                    onClick={logout}
                    className="px-4 py-2 text-sm font-medium text-destructive bg-destructive/10 hover:bg-destructive/20 rounded-md transition-colors min-w-[110px]"
                >
                    {t('auth.signOut')}
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleLoginClick}
            className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-md shadow-sm transition-colors min-w-[110px]"
        >
            {t('auth.signIn')}
        </button>
    );
};
