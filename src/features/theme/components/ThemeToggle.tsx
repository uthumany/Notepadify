import { Moon, Sun } from 'lucide-react';
import { useThemeStore, useThemeActions } from '@/features/theme/store/themeStore';
import { Button } from '@/shared/components/ui/button';

export function ThemeToggle() {
    const theme = useThemeStore((state) => state.theme);
    const { toggleTheme } = useThemeActions();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
        >
            {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
            ) : (
                <Moon className="h-5 w-5" />
            )}
        </Button>
    );
}
