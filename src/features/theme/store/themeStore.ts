import { create } from 'zustand';

interface ThemeState {
    theme: 'light' | 'dark' | 'system';
    actions: {
        setTheme: (theme: 'light' | 'dark' | 'system') => void;
        toggleTheme: () => void;
    };
}

export const useThemeStore = create<ThemeState>((set) => ({
    theme: 'dark',
    actions: {
        setTheme: (theme) => {
            set({ theme });
            if (theme === 'dark') {
                document.documentElement.classList.add('dark');
            } else if (theme === 'light') {
                document.documentElement.classList.remove('dark');
            } else {
                // Handle system theme
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (prefersDark) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        },
        toggleTheme: () =>
            set((state) => {
                const newTheme = state.theme === 'dark' ? 'light' : 'dark';
                if (newTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
                return { theme: newTheme };
            }),
    },
}));

export const useThemeActions = () => useThemeStore((state) => state.actions);
