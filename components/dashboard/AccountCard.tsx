'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Edit2, Check, X, ChevronRight } from 'lucide-react';
import { useSandbox, type Account } from '@/context/SandboxContext';

interface AccountCardProps {
    index: number;
    data: Account;
}

export function AccountCard({ index, data }: AccountCardProps) {
    const { updateAccount } = useSandbox();
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(data);

    const handleSave = () => {
        updateAccount(index, {
            ...editData,
            balance: Number(editData.balance),
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditData(data);
        setIsEditing(false);
    };

    return (
        <div className="bg-white border rounded shadow-sm hover:shadow-md transition-shadow">
            <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between border-b gap-4">
                {/* Left: Account Info */}
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        {isEditing ? (
                            <Input
                                value={editData.name}
                                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                className="font-bold text-lg text-[#004685] h-8"
                            />
                        ) : (
                            <h3 className="text-lg font-bold text-[#004685] hover:underline cursor-pointer">{data.name}</h3>
                        )}
                    </div>

                    <div className="text-sm text-gray-500 space-y-1">
                        <div className="flex items-center gap-2">
                            <span>Account ending in</span>
                            {isEditing ? (
                                <Input
                                    value={editData.accountNumber}
                                    onChange={(e) => setEditData({ ...editData, accountNumber: e.target.value })}
                                    className="w-32 h-6 text-xs"
                                />
                            ) : (
                                <span className="font-medium">{data.accountNumber.slice(-4)}</span>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400">Routing:</span>
                            {isEditing ? (
                                <Input
                                    value={editData.routingNumber}
                                    onChange={(e) => setEditData({ ...editData, routingNumber: e.target.value })}
                                    className="w-32 h-6 text-xs"
                                />
                            ) : (
                                <span className="text-xs text-gray-400 font-mono">{data.routingNumber}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right: Balance */}
                <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">Available Balance</div>
                    {isEditing ? (
                        <div className="flex items-center justify-end">
                            <span className="mr-1">$</span>
                            <Input
                                type="number"
                                value={editData.balance}
                                onChange={(e) => setEditData({ ...editData, balance: parseFloat(e.target.value) })}
                                className="w-36 h-8 text-right font-bold text-xl"
                            />
                        </div>
                    ) : (
                        <div className="text-2xl font-normal text-gray-900">
                            ${data.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-2 items-end pl-4 md:border-l">
                    {isEditing ? (
                        <>
                            <Button size="sm" onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white w-full">Save</Button>
                            <Button size="sm" variant="outline" onClick={handleCancel} className="w-full">Cancel</Button>
                        </>
                    ) : (
                        <>
                            <Button size="sm" variant="ghost" className="text-[#004685] hover:bg-blue-50 w-full justify-start" onClick={() => setIsEditing(true)}>
                                <Edit2 className="w-4 h-4 mr-2" /> Edit Info
                            </Button>
                            <Button size="sm" variant="ghost" className="text-[#004685] hover:bg-blue-50 w-full justify-start">
                                <ChevronRight className="w-4 h-4 mr-2" /> Quick View
                            </Button>
                        </>
                    )}
                </div>
            </div>

            {/* Quick Actions Footer */}
            <div className="bg-gray-50 p-3 flex gap-4 text-sm text-[#004685] font-medium overflow-x-auto">
                <span className="cursor-pointer hover:underline whitespace-nowrap">Pay Bills</span>
                <span className="cursor-pointer hover:underline whitespace-nowrap">Transfer</span>
                <Link href="/invoices" className="cursor-pointer hover:underline whitespace-nowrap">Statements & Docs</Link>
                <span className="cursor-pointer hover:underline whitespace-nowrap">Alerts</span>
            </div>
        </div>
    );
}
