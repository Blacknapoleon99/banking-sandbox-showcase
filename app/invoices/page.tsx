'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import Link from 'next/link'; // Correction: imported Link
import { useSandbox } from '@/context/SandboxContext';
import { AddStatementModal } from '@/components/dashboard/AddStatementModal';
import { SandboxProvider } from '@/context/SandboxContext';

function StatementsPageContent() {
    const { statements, accounts, deleteStatement } = useSandbox();
    const [selectedAccount, setSelectedAccount] = useState('All Accounts');
    const [selectedYear, setSelectedYear] = useState('2025');
    const [isModalOpen, setIsModalOpen] = useState(false); // Correction: Renamed to matches usage

    // Toggle Section Logic
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({
        statements: true,
        tax: false,
        notifications: false,
        other: false
    });

    const toggleSection = (section: string) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    // Helper functions
    const getAccountName = (accountId: string) => {
        const account = accounts.find(acc => acc.id === accountId);
        return account ? `${account.name} - ${account.last4}` : 'Unknown Account';
    };

    // Filter statements based on selectedAccount and selectedYear
    const filteredStatements = statements.filter(statement => {
        // Account filtering: Handle 'All Accounts' or matching specific account number/last4
        const matchesAccount = selectedAccount === 'All Accounts' ||
            (accounts.find(a => a.id === statement.accountId)?.last4 === selectedAccount);

        // Year filtering
        const matchesYear = statement.date.includes(selectedYear);
        return matchesAccount && matchesYear;
    });

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-baseline gap-2">
                        <h1 className="text-xl text-gray-700">Statements & Documents for</h1>
                        <select
                            className="text-[#004685] font-bold bg-transparent border-none outline-none cursor-pointer hover:underline"
                            value={selectedAccount}
                            onChange={(e) => setSelectedAccount(e.target.value)}
                        >
                            <option value="All Accounts">All Accounts</option>
                            {accounts.map(acc => (
                                <option key={acc.id} value={acc.last4}>{acc.name} - {acc.last4}</option>
                            ))}
                        </select>
                        <span className="text-gray-700">in</span>
                        <select
                            className="text-[#004685] font-bold bg-transparent border-none outline-none cursor-pointer hover:underline"
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                        >
                            <option>2025</option>
                            <option>2024</option>
                            <option>2023</option>
                        </select>
                    </div>

                    <div className="flex gap-4 text-xs text-[#004685] hidden md:flex">
                        <div className="text-right space-y-1">
                            <Link href="#" className="block hover:underline">What documents are available?</Link>
                            <Link href="#" className="block hover:underline">Enable screen reader formatted PDFs</Link>
                            <Link href="#" className="block hover:underline">Tax resources FAQs</Link>
                        </div>
                    </div>
                </div>

                {/* Hidden Add Statement Button - Invisible but clickable area */}
                <div className="relative mb-4 h-8">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="absolute top-0 left-0 opacity-0 w-80 h-16 cursor-pointer"
                        aria-hidden="true"
                        tabIndex={-1}
                    >
                        Add Statement
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Statements Section */}
                    <div className="border-t border-gray-200 pt-4">
                        <button
                            className="flex items-center gap-2 text-[#E31837] font-bold text-sm mb-4 hover:none cursor-default"
                            onClick={() => toggleSection('statements')}
                        >
                            <span className="text-xs">{openSections.statements ? '▼' : '▶'}</span> Statements
                        </button>

                        {openSections.statements && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                                {filteredStatements.map((statement) => (
                                    <div key={statement.id} className="group bg-gray-100 border-t-4 border-[#004685] p-4 shadow-sm min-h-[140px] flex flex-col justify-between hover:bg-white transition-colors">
                                        <div>
                                            <h3 className="font-bold text-gray-800 text-sm mb-1">{statement.month}</h3>
                                            <p className="text-xs text-gray-500 mb-2">Statement</p>
                                            <p className="text-[10px] text-gray-500 mb-1">{getAccountName(statement.accountId)}</p>
                                            <p className="text-[10px] text-gray-500">{statement.date}</p>
                                        </div>
                                        <div className="mt-3 space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                            <button
                                                onClick={() => window.open(statement.pdfUrl, '_blank')}
                                                className="block text-[10px] text-[#004685] hover:underline text-left"
                                            >
                                                View PDF
                                            </button>
                                            <button
                                                onClick={() => window.open(statement.pdfUrl, '_blank')}
                                                className="block text-[10px] text-[#004685] hover:underline text-left"
                                            >
                                                Download PDF
                                            </button>
                                            <button
                                                onClick={() => deleteStatement(statement.id)}
                                                className="block text-[10px] text-red-600 hover:underline text-left"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Links */}
                <div className="border-t pt-6 space-y-4 mt-8">
                    <div>
                        <Link href="#" className="text-[#004685] font-semibold hover:underline text-sm">Request Statements</Link>
                        <p className="text-sm text-gray-600 mt-1">Get older statements for eligible accounts.</p>
                    </div>
                    <div>
                        <Link href="#" className="text-[#004685] font-semibold hover:underline text-sm">Manage your Paperless Settings</Link>
                        <p className="text-sm text-gray-600 mt-1">Get safe, secure statements right in your desktop.</p>
                    </div>
                </div>

                {/* Footer Note */}
                <p className="mt-8 text-xs text-gray-500">
                    Tax statements can only be downloaded because they contain your Tax Identification Number (TIN), Social Security Number (SSN) and/or full account number.
                </p>

                <AddStatementModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            </div>
        </DashboardLayout>
    );
}

export default function StatementsPage() {
    return (
        <SandboxProvider>
            <StatementsPageContent />
        </SandboxProvider>
    );
}
