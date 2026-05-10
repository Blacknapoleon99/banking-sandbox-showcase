'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AccountCard } from '@/components/dashboard/AccountCard';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { useSandbox } from '@/context/SandboxContext';
import { ActivityCenter } from '@/components/dashboard/ActivityCenter';
import { AddAccountModal } from '@/components/dashboard/AddAccountModal';

export default function DashboardPage() {
    const { accounts } = useSandbox();
    const [showAddAccount, setShowAddAccount] = useState(false);

    return (
        <DashboardLayout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Column (Accounts & Transactions) */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-base font-normal text-gray-800">
                                <span className="text-[#E31837] font-bold">●</span> Personal accounts<sup>*</sup>
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {accounts.map((account, index) => (
                                <AccountCard key={index} index={index} data={account} />
                            ))}
                        </div>
                    </section>

                    {/* Investment Section */}
                    <section className="bg-white border rounded p-4">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <span className="text-[#E31837] font-bold">●</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-800 mb-2">Investment accounts</h3>
                                <div className="flex items-center gap-4">
                                    <div className="text-[#004685] font-serif text-xl">MERRILL</div>
                                    <div className="text-sm text-gray-600">
                                        New year. New goals. New opportunities. <span className="text-[#004685] font-semibold">Get up to $600</span> when you invest in a new Merrill account.
                                    </div>
                                </div>
                                <a href="#" className="text-[#004685] text-sm hover:underline mt-2 inline-block">See more &gt;&gt;</a>
                            </div>
                        </div>
                    </section>

                    {/* Open Account Link */}
                    <button
                        onClick={() => setShowAddAccount(true)}
                        className="flex items-center gap-2 text-[#004685] text-sm cursor-pointer hover:underline"
                    >
                        <span className="text-2xl">⊕</span>
                        <span>Open a new account</span>
                    </button>

                    <TransactionList />
                </div>

                {/* Sidebar Column (Activity Center & Ads) */}
                <div className="space-y-6">
                    <ActivityCenter />

                    {/* Promo Ad */}
                    <div className="bg-white border rounded overflow-hidden">
                        <div className="p-4 text-center">
                            <h3 className="font-bold text-gray-800 mb-2">Invest for retirement</h3>
                            <div className="bg-[#004685] text-white py-3 px-4 rounded">
                                <div className="text-xs">Get up to</div>
                                <div className="text-4xl font-bold text-[#7FD7A6]">$600</div>
                                <div className="text-xs mt-1">when you invest in a new</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <AddAccountModal isOpen={showAddAccount} onClose={() => setShowAddAccount(false)} />
        </DashboardLayout>
    );
}


