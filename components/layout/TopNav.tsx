'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Search, Lock } from 'lucide-react';
import { useSandbox } from '@/context/SandboxContext';
import { UpdateProfileModal } from '@/components/dashboard/UpdateProfileModal';

const mainNav = [
    { name: 'Accounts', href: '/' },
    { name: 'Pay & Transfer', href: '/transfers' },
    { name: 'Rewards & Deals', href: '/rewards' },
    { name: 'Tools & Investing', href: '/investing' },
    { name: 'Security Center', href: '/security' },
    { name: 'Open an Account', href: '/open' },
    { name: 'Help & Support', href: '/help' },
];

export function TopNav() {
    const pathname = usePathname();
    const { user } = useSandbox();
    const [showProfileModal, setShowProfileModal] = useState(false);

    // Extract first name for greeting
    const firstName = user.name.split(' ')[0];

    return (
        <header className="flex flex-col w-full">
            {/* FDIC Bar */}
            <div className="bg-white border-b text-xs py-1.5 px-4 flex justify-center items-center gap-2 text-gray-600">
                <span>Bank of America deposit products:</span>
                <span className="font-bold text-[#004685] border border-[#004685] px-1 text-[10px]">FDIC</span>
                <span className="text-gray-500">FDIC Insured - Backed by the full faith and credit of the U.S. Government</span>
            </div>

            {/* Top Red Banner */}
            {/* Top Red Banner */}
            <div
                className="text-white px-4 md:px-8 py-5 flex justify-between items-center shadow-md border-b-[3px] border-[#B9122B]"
                style={{
                    background: 'linear-gradient(135deg, #DC1431 0%, #E31837 50%, #DC1431 100%)',
                    backgroundColor: '#E31837'
                }}
            >
                <div className="flex items-center gap-4">
                    {/* BofA Logo Section */}
                    <Link href="/" className="flex items-center gap-0.5 select-none">
                        {/* 1. BANK OF AMERICA Text - Thinner (font-semibold) + Wider Tracking */}
                        <span className="text-white text-2xl font-semibold tracking-[0.12em] leading-none">
                            BANK OF AMERICA
                        </span>

                        {/* 2. Logo Image (Flagscape) - Huge Size */}
                        <img
                            src="/logo.png"
                            alt="Bank of America Logo"
                            className="h-[105px] w-auto mix-blend-plus-lighter"
                        />
                    </Link>

                    {/* 3. Online Banking Text - No Divider */}
                    <span className="text-white text-xl font-light tracking-wide ml-1">
                        Online Banking
                    </span>
                </div>

                <div className="flex items-center text-sm gap-6">
                    <span className="hidden md:inline">{user.name}</span>
                    <span className="hidden md:inline cursor-pointer hover:underline">Profile & Settings</span>
                    <span className="hidden md:inline cursor-pointer hover:underline">Saved Items</span>
                    <div className="flex items-center gap-2 font-semibold cursor-pointer hover:bg-white/10 px-3 py-1 rounded transition">
                        <Lock className="w-4 h-4" />
                        <span>Log Out</span>
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer">
                        <span>Search</span>
                        <Search className="w-4 h-4" />
                    </div>
                </div>
            </div>

            {/* Main Navigation Tabs */}
            <div className="bg-[#F2F2F2] border-b border-gray-300 px-4 md:px-8">
                <nav className="flex space-x-0 overflow-x-auto" aria-label="Tabs">
                    {mainNav.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "whitespace-nowrap py-3 px-4 text-sm font-medium border-b-4 transition-colors",
                                    isActive
                                        ? "border-[#E31837] bg-white text-[#E31837]"
                                        : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                                )}
                            >
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            {/* Welcome Area - Hidden on Invoices/Statements page */}
            {pathname !== '/invoices' && (
                <div className="bg-white border-b px-4 md:px-8 py-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-xl text-gray-800">
                            Hello, <span className="font-normal">{firstName}</span>
                        </h1>
                        <div className="text-sm text-gray-500 flex items-center gap-4 mt-1">
                            <button
                                onClick={() => setShowProfileModal(true)}
                                className="text-[#004685] hover:underline"
                            >
                                Update Profile
                            </button>
                            <span className="text-gray-300">|</span>
                            <Link href="/security" className="text-[#004685] hover:underline">Security Center</Link>
                        </div>
                    </div>
                </div>
            )}

            <UpdateProfileModal isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} />
        </header>
    );
}

