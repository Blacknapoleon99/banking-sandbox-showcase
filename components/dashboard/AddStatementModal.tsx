'use client';

import { useState, useRef } from 'react';
import { X, Upload, FileText } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSandbox } from '@/context/SandboxContext';

interface AddStatementModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export function AddStatementModal({ isOpen, onClose }: AddStatementModalProps) {
    const { addStatement, accounts } = useSandbox();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null); // New state for PDF URL
    const [formData, setFormData] = useState({
        month: 'January',
        year: '2025',
        accountIndex: 0,
    });

    // New state for statement data, potentially to be pre-filled or used during upload
    const [statementData, setStatementData] = useState({
        accountName: '',
        accountNumber: '',
    });

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Create a unique file name
        const fileName = `${Date.now()}_${file.name}`;

        try {
            // Upload to Supabase Storage
            const { data, error } = await supabase.storage
                .from('statements')
                .upload(fileName, file);

            if (error) {
                console.error('Upload error:', error);
                alert('Failed to upload statement. Check Supabase configuration.');
                return;
            }

            // Get Public URL
            const { data: publicUrlData } = supabase.storage
                .from('statements')
                .getPublicUrl(fileName);

            if (publicUrlData) {
                setPdfUrl(publicUrlData.publicUrl);
                setSelectedFile(file); // Keep selected file for display
                // Also set a default name if empty
                if (!statementData.accountName) {
                    setStatementData(prev => ({ ...prev, accountName: file.name.split('.')[0] }));
                }
            }
        } catch (err) {
            console.error('Unexpected upload error:', err);
            alert('An unexpected error occurred during upload.');
        }
    };

    // Original handleFileChange is now replaced/modified by handleUpload
    // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const file = e.target.files?.[0];
    //     if (file && file.type === 'application/pdf') {
    //         setSelectedFile(file);
    //     }
    // };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const account = accounts[formData.accountIndex];
        // Use the uploaded PDF URL if available, otherwise fallback
        const fileUrl = pdfUrl || (selectedFile ? URL.createObjectURL(selectedFile) : '#');

        const day = Math.floor(Math.random() * 20) + 10;
        const monthShort = formData.month.slice(0, 3);

        addStatement({
            id: Date.now().toString(),
            month: formData.month,
            year: formData.year,
            accountName: account?.name || 'Adv Plus Banking',
            accountNumber: account?.accountNumber || '9064',
            accountId: account?.id || 'acc1',
            date: `${monthShort} ${day}, ${formData.year}`,
            pdfUrl: fileUrl,
        });

        setSelectedFile(null);
        setFormData({
            month: 'January',
            year: '2025',
            accountIndex: 0,
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="flex items-center justify-between p-4 border-b bg-[#E31837] text-white rounded-t-lg">
                    <h2 className="text-lg font-semibold">Add New Statement</h2>
                    <button onClick={onClose} className="hover:bg-white/10 p-1 rounded">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                            <select
                                value={formData.month}
                                onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#E31837]"
                            >
                                {months.map(month => (
                                    <option key={month} value={month}>{month}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                            <select
                                value={formData.year}
                                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#E31837]"
                            >
                                <option value="2025">2025</option>
                                <option value="2024">2024</option>
                                <option value="2023">2023</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Account</label>
                        <select
                            value={formData.accountIndex}
                            onChange={(e) => setFormData({ ...formData, accountIndex: parseInt(e.target.value) })}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#E31837]"
                        >
                            {accounts.map((account, index) => (
                                <option key={index} value={index}>
                                    {account.name} - {account.accountNumber}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">PDF Statement</label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf"
                            onChange={handleUpload}
                            className="hidden"
                        />
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-[#E31837] transition"
                        >
                            <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                            {selectedFile ? (
                                <p className="text-sm text-green-600 font-medium">{selectedFile.name}</p>
                            ) : (
                                <p className="text-sm text-gray-500">Click to upload PDF statement</p>
                            )}
                        </div>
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
                            className="flex-1 px-4 py-2 bg-[#E31837] text-white rounded hover:bg-red-700 font-semibold"
                        >
                            Add Statement
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
