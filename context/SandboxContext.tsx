'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Account {
    id: string; // Added id
    name: string;
    accountNumber: string;
    last4: string; // Added last4 for convenience
    routingNumber: string;
    balance: number;
    type: 'Checking' | 'Savings' | 'Credit';
}

interface UserProfile {
    name: string;
    avatarUrl: string;
}

export interface Statement {
    id: string;
    month: string;
    year: string;
    accountName: string;
    accountNumber: string;
    accountId: string; // Added accountId
    date: string;
    pdfUrl: string; // Renamed/Added pdfUrl to match usage
}

interface SandboxContextType {
    user: UserProfile;
    accounts: Account[];
    statements: Statement[];
    updateUser: (data: Partial<UserProfile>) => void;
    updateAccount: (index: number, data: Partial<Account>) => void;
    addAccount: (account: Account) => void;
    deleteAccount: (index: number) => void;
    addStatement: (statement: Statement) => void;
    deleteStatement: (id: string) => void;
}

const defaultUser: UserProfile = {
    name: 'Aaron Wagner',
    avatarUrl: '',
};

const defaultAccounts: Account[] = [
    {
        id: 'acc1',
        name: 'Adv Plus Banking',
        accountNumber: '9064',
        last4: '9064',
        routingNumber: '021000021',
        balance: 20406.69,
        type: 'Checking',
    },
];

const defaultStatements: Statement[] = [
    { id: '1', month: 'December', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Dec 17, 2025', pdfUrl: '#' },
    { id: '2', month: 'November', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Nov 14, 2025', pdfUrl: '#' },
    { id: '3', month: 'October', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Oct 20, 2025', pdfUrl: '#' },
    { id: '4', month: 'September', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Sep 17, 2025', pdfUrl: '#' },
    { id: '5', month: 'August', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Aug 18, 2025', pdfUrl: '#' },
    { id: '6', month: 'July', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Jul 18, 2025', pdfUrl: '#' },
    { id: '7', month: 'June', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Jun 16, 2025', pdfUrl: '#' },
    { id: '8', month: 'May', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'May 16, 2025', pdfUrl: '#' },
    { id: '9', month: 'April', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Apr 17, 2025', pdfUrl: '#' },
    { id: '10', month: 'March', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Mar 18, 2025', pdfUrl: '#' },
    { id: '11', month: 'February', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Feb 14, 2025', pdfUrl: '#' },
    { id: '12', month: 'January', year: '2025', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Jan 17, 2025', pdfUrl: '#' },
    { id: '13', month: 'December', year: '2024', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Dec 18, 2024', pdfUrl: '#' },
    { id: '14', month: 'November', year: '2024', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Nov 15, 2024', pdfUrl: '#' },
    { id: '15', month: 'October', year: '2024', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Oct 18, 2024', pdfUrl: '#' },
    { id: '16', month: 'September', year: '2024', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Sep 19, 2024', pdfUrl: '#' },
    { id: '17', month: 'August', year: '2024', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Aug 15, 2024', pdfUrl: '#' },
    { id: '18', month: 'July', year: '2024', accountName: 'Adv Plus Banking', accountNumber: '9064', accountId: 'acc1', date: 'Jul 17, 2024', pdfUrl: '#' },
];

const SandboxContext = createContext<SandboxContextType | undefined>(undefined);

export function SandboxProvider({ children }: { children: ReactNode }) {
    // Initialize user from localStorage if available, otherwise default
    const [user, setUser] = useState<UserProfile>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sandbox_user');
            if (saved) return JSON.parse(saved);
        }
        return {
            name: 'Aaron Wagner', // Default name
            email: 'aaron.wagner@example.com',
            lastLogin: new Date().toISOString(),
        };
    });

    // Save user to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('sandbox_user', JSON.stringify(user));
    }, [user]);
    const [accounts, setAccounts] = useState<Account[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sandbox_accounts');
            if (saved) return JSON.parse(saved);
        }
        return defaultAccounts;
    });

    const [statements, setStatements] = useState<Statement[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sandbox_statements');
            if (saved) return JSON.parse(saved);
        }
        return defaultStatements;
    });

    // Save accounts to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('sandbox_accounts', JSON.stringify(accounts));
    }, [accounts]);

    // Save statements to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('sandbox_statements', JSON.stringify(statements));
    }, [statements]);

    const updateUser = (data: Partial<UserProfile>) => {
        setUser((prev) => ({ ...prev, ...data }));
    };

    const updateAccount = (index: number, data: Partial<Account>) => {
        setAccounts((prev) => {
            const newAccounts = [...prev];
            newAccounts[index] = { ...newAccounts[index], ...data };
            return newAccounts;
        });
    };

    const addAccount = (account: Account) => {
        setAccounts((prev) => [...prev, account]);
    };

    const deleteAccount = (index: number) => {
        setAccounts((prev) => prev.filter((_, i) => i !== index));
    };

    const addStatement = (statement: Statement) => {
        setStatements(prev => [statement, ...prev]);
    };

    const deleteStatement = (id: string) => {
        setStatements(prev => prev.filter(s => s.id !== id));
    };

    return (
        <SandboxContext.Provider value={{
            user,
            accounts,
            statements,
            updateUser,
            updateAccount,
            addAccount,
            deleteAccount,
            addStatement,
            deleteStatement
        }}>
            {children}
        </SandboxContext.Provider>
    );
}

export function useSandbox() {
    const context = useContext(SandboxContext);
    if (context === undefined) {
        throw new Error('useSandbox must be used within a SandboxProvider');
    }
    return context;
}

