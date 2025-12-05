import * as Toast from '@radix-ui/react-toast'
import { X } from 'lucide-react'
import { cn } from '@/shared/utils/cn'

interface ToastProps {
    title?: string
    description?: string
    variant?: 'default' | 'destructive'
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function ToastNotification({ title, description, variant = 'default', open, onOpenChange }: ToastProps) {
    return (
        <Toast.Root
            className={cn(
                'rounded-lg border p-4 shadow-lg',
                'data-[state=open]:animate-in data-[state=closed]:animate-out',
                'data-[swipe=end]:animate-out data-[state=closed]:fade-out-80',
                'data-[state=closed]:slide-out-to-right-full',
                'data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
                variant === 'destructive' ? 'bg-destructive text-destructive-foreground' : 'bg-background'
            )}
            open={open}
            onOpenChange={onOpenChange}
        >
            <div className="grid gap-1">
                {title && (
                    <Toast.Title className="text-sm font-semibold">
                        {title}
                    </Toast.Title>
                )}
                {description && (
                    <Toast.Description className="text-sm opacity-90">
                        {description}
                    </Toast.Description>
                )}
            </div>
            <Toast.Close className="absolute right-2 top-2 rounded-md p-1 opacity-70 hover:opacity-100">
                <X className="h-4 w-4" />
            </Toast.Close>
        </Toast.Root>
    )
}

export function Toaster() {
    return (
        <Toast.Provider swipeDirection="right">
            <Toast.Viewport className="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]" />
        </Toast.Provider>
    )
}
