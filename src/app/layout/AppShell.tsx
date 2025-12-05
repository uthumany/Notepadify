import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Box, Settings, Palette, Users } from 'lucide-react';
import { ThemeToggle } from '@/features/theme/components/ThemeToggle';
import { cn } from '@/shared/utils/cn';

const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Spatial Board', href: '/board', icon: Box },
    { name: 'Settings', href: '/settings', icon: Settings },
    { name: 'Themes', href: '/themes', icon: Palette },
];

export function AppShell() {
    const location = useLocation();

    return (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground">
            {/* Header */}
            <header className="flex h-16 items-center gap-4 border-b bg-background/

95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6">
                <div className="flex items-center gap-2">
                    <Box className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                        Notepadify
                    </span>
                </div>

                <nav className="ml-8 hidden md:flex items-center gap-6">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    'flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary',
                                    isActive ? 'text-primary' : 'text-muted-foreground'
                                )}
                            >
                                <Icon className="h-4 w-4" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="ml-auto flex items-center gap-4">
                    <ThemeToggle />
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden">
                <Outlet />
            </main>
        </div>
    );
}
