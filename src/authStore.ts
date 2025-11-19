import { useState, useEffect } from 'react';

type User = {
    username: string;
};

type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
};

let state: AuthState = {
    isAuthenticated: false,
    user: null,
};

const listeners = new Set<(state: AuthState) => void>();

const notify = () => {
    listeners.forEach(listener => listener(state));
};

export const authStore = {
    getState: () => state,

    login: (username: string) => {
        state = {
            isAuthenticated: true,
            user: { username },
        };
        notify();
        if (typeof window !== 'undefined') {
            localStorage.setItem('mock_auth_user', JSON.stringify(state.user));
        }
    },

    logout: () => {
        state = {
            isAuthenticated: false,
            user: null,
        };
        notify();
        if (typeof window !== 'undefined') {
            localStorage.removeItem('mock_auth_user');
        }
    },

    subscribe: (listener: (state: AuthState) => void) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
    },

    init: () => {
        if (typeof window === 'undefined') return;
        const stored = localStorage.getItem('mock_auth_user');
        if (stored) {
            try {
                const user = JSON.parse(stored);
                state = { isAuthenticated: true, user };
                notify();
            } catch (e) {
                console.error('Failed to parse stored auth', e);
            }
        }
    }
};

// React hook for easy usage
export const useAuth = () => {
    const [authState, setAuthState] = useState(authStore.getState());

    useEffect(() => {
        const unsubscribe = authStore.subscribe(setAuthState);
        return () => { unsubscribe(); };
    }, []);

    return {
        ...authState,
        login: authStore.login,
        logout: authStore.logout
    };
};

// Initialize on load
authStore.init();
