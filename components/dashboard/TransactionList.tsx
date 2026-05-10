'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Edit2, Check, X, Search, Filter, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface Transaction {
    id: string;
    date: string;
    description: string;
    type: 'Debit' | 'Credit';
    amount: number;
    status: 'Posted' | 'Pending';
    category: string;
}

const initialTransactions: Transaction[] = [
    { id: '1', date: 'Oct 24', description: 'Netflix Subscription', type: 'Debit', amount: -15.99, status: 'Posted', category: 'Entertainment' },
    { id: '2', date: 'Oct 23', description: 'Grocery Store', type: 'Debit', amount: -124.50, status: 'Posted', category: 'Groceries' },
    { id: '3', date: 'Oct 22', description: 'Payroll Deposit', type: 'Credit', amount: 3500.00, status: 'Posted', category: 'Income' },
    { id: '4', date: 'Oct 21', description: 'Coffee Shop', type: 'Debit', amount: -4.50, status: 'Pending', category: 'Dining' },
    { id: '5', date: 'Oct 20', description: 'Uber Trip', type: 'Debit', amount: -24.20, status: 'Posted', category: 'Transport' },
];

export function TransactionList() {
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editData, setEditData] = useState<Transaction>(initialTransactions[0]);

    const handleEdit = (tx: Transaction) => {
        setEditingId(tx.id);
        setEditData(tx);
    };

    const handleSave = () => {
        setTransactions(prev => prev.map(t => t.id === editingId ? { ...editData, amount: Number(editData.amount) } : t));
        setEditingId(null);
    };

    return (
        <div className="rounded-xl border bg-white shadow-sm">
            <div className="flex items-center justify-between border-b p-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="h-8"><Filter className="mr-2 h-3 w-3" /> Filter</Button>
                    <Button variant="outline" size="sm" className="h-8"><Download className="mr-2 h-3 w-3" /> Export</Button>
                </div>
            </div>
            <div className="p-0">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                        <tr>
                            <th className="px-6 py-3 font-medium">Date</th>
                            <th className="px-6 py-3 font-medium">Description</th>
                            <th className="px-6 py-3 font-medium">Category</th>
                            <th className="px-6 py-3 font-medium text-right">Amount</th>
                            <th className="px-6 py-3 font-medium text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="group hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {editingId === tx.id ? (
                                        <Input value={editData.date} onChange={(e) => setEditData({ ...editData, date: e.target.value })} className="h-7 w-20" />
                                    ) : (
                                        <span className="text-gray-600">{tx.date}</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    {editingId === tx.id ? (
                                        <div className="space-y-1">
                                            <Input value={editData.description} onChange={(e) => setEditData({ ...editData, description: e.target.value })} className="h-7" />
                                            <select
                                                value={editData.status}
                                                onChange={(e) => setEditData({ ...editData, status: e.target.value as 'Posted' | 'Pending' })}
                                                className="text-xs border rounded px-1 py-0.5"
                                            >
                                                <option value="Posted">Posted</option>
                                                <option value="Pending">Pending</option>
                                            </select>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-900">{tx.description}</span>
                                            <span className="text-xs text-gray-400">{tx.status}</span>
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-gray-500">
                                    {editingId === tx.id ? (
                                        <Input value={editData.category} onChange={(e) => setEditData({ ...editData, category: e.target.value })} className="h-7 w-28" />
                                    ) : (
                                        <Badge variant="secondary" className="font-normal">{tx.category}</Badge>
                                    )}
                                </td>
                                <td className={cn("px-6 py-4 text-right font-medium", tx.amount > 0 ? "text-green-600" : "text-gray-900")}>
                                    {editingId === tx.id ? (
                                        <Input
                                            type="number"
                                            value={editData.amount}
                                            onChange={(e) => setEditData({ ...editData, amount: parseFloat(e.target.value) })}
                                            className="h-7 w-24 ml-auto text-right"
                                        />
                                    ) : (
                                        tx.amount > 0 ? `+$${tx.amount.toFixed(2)}` : `-$${Math.abs(tx.amount).toFixed(2)}`
                                    )}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {editingId === tx.id ? (
                                        <div className="flex justify-center gap-1">
                                            <Button size="icon" variant="ghost" className="h-6 w-6 text-green-600 hover:text-green-700 hover:bg-green-50" onClick={handleSave}>
                                                <Check className="h-3 w-3" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-6 w-6 text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => setEditingId(null)}>
                                                <X className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    ) : (
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                            onClick={() => handleEdit(tx)}
                                        >
                                            <Edit2 className="h-3 w-3 text-gray-400" />
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
