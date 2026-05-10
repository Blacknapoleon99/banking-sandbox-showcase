'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, FileText, Settings, CreditCard, PieChart } from 'lucide-react';

const navigation = [
    { name: 'Accounts', href: '/', icon: CreditCard },
    { name: 'Transfers', href: '/transfers', icon: LayoutDashboard },
    { name: 'Statements & Docs', href: '/invoices', icon: FileText },
    { name: 'Investments', href: '/investments', icon: PieChart },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col bg-[#1e1e1e] text-white">
            <div className="flex h-16 items-center px-6">
                <div className="text-2xl font-bold tracking-tight text-red-600">
                    Bank<span className="text-white">Sandbox</span>
                </div>
            </div>
            <div className="flex flex-1 flex-col overflow-y-auto py-4">
                <nav className="flex-1 space-y-1 px-2">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-red-600 text-white'
                                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        'mr-3 h-5 w-5 flex-shrink-0',
                                        isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                                    )}
                                />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <div className="border-t border-gray-800 p-4">
                <p className="text-xs text-gray-500">Sandbox Mode Active</p>
            </div>
        </div>
    );
}
