'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { useSandbox, type Account } from '@/context/SandboxContext';

interface AddAccountModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddAccountModal({ isOpen, onClose }: AddAccountModalProps) {
    const { addAccount } = useSandbox();
    const [formData, setFormData] = useState({
        name: '',
        accountNumber: '',
        routingNumber: '021000021',
        balance: 0,
        type: 'Checking' as Account['type'],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addAccount({
            ...formData,
            id: Math.random().toString(36).substr(2, 9), // Generate random ID
            last4: formData.accountNumber.slice(-4), // Extract last 4 digits
            balance: Number(formData.balance),
        });
        setFormData({
            name: '',
            accountNumber: '',
            routingNumber: '021000021',
            balance: 0,
            type: 'Checking',
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="flex items-center justify-between p-4 border-b bg-[#004685] text-white rounded-t-lg">
                    <h2 className="text-lg font-semibold">Add New Account</h2>
                    <button onClick={onClose} className="hover:bg-white/10 p-1 rounded">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g., Adv Plus Banking"
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#004685]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Account Number (last 4 digits)</label>
                        <input
                            type="text"
                            required
                            maxLength={4}
                            value={formData.accountNumber}
                            onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                            placeholder="e.g., 9064"
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#004685]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Routing Number</label>
                        <input
                            type="text"
                            required
                            value={formData.routingNumber}
                            onChange={(e) => setFormData({ ...formData, routingNumber: e.target.value })}
                            placeholder="e.g., 021000021"
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#004685]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Balance</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2 text-gray-500">$</span>
                            <input
                                type="number"
                                required
                                step="0.01"
                                value={formData.balance}
                                onChange={(e) => setFormData({ ...formData, balance: parseFloat(e.target.value) || 0 })}
                                className="w-full pl-7 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#004685]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as Account['type'] })}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#004685]"
                        >
                            <option value="Checking">Checking</option>
                            <option value="Savings">Savings</option>
                            <option value="Credit">Credit</option>
                        </select>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-[#004685] text-white rounded hover:bg-[#003366] font-semibold"
                        >
                            Add Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
