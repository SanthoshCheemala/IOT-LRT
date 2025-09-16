// app/(auth)/layout.tsx
import Sidebar from '@/components/Sidebar';
import { getUserFromCookies } from '@/lib/getUserFromCookies';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const checkAuthentication = async () => {
            const user = getUserFromCookies(); // Check user from cookies/session
            if (user) {
                setIsAuthenticated(true);
                // Optionally redirect to a protected page if already authenticated
                router.push('/');
            } else {
                setIsAuthenticated(false);
            }
        };

        checkAuthentication();
    }, [router]);

    if (isAuthenticated === null) {
        return <div>Loading...</div>; // Show loading while checking authentication
    }

    const isLoginPage = pathname === '/auth/login';

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Conditionally render Sidebar only on non-login pages */}
            {!isLoginPage && <Sidebar />}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
