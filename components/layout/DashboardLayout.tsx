'use client';

import { ReactNode } from 'react';
import { TopNav } from './TopNav';

export function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-[#F4F5F8]">
            <TopNav />
            {/* Main Container - Centered with max-width usually */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>

            {/* Footer Placeholder */}
            <footer className="bg-gray-800 text-white py-12 mt-12">
                <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-400">
                    <p>&copy; 2024 Bank of Sandbox. All rights reserved. Member FDIC.</p>
                </div>
            </footer>
        </div>
    );
}
