'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Plus, Upload } from 'lucide-react';
import { useSandbox } from '@/context/SandboxContext';
import { supabase } from '@/lib/supabase';

export function StatementList() {
    const { statements, addStatement } = useSandbox();
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        setIsUploading(true);
        const file = e.target.files[0];
        const fileName = `statements/ST-${Date.now()}-${file.name.replace(/\s/g, '-')}`;

        try {
            const { data, error } = await supabase.storage
                .from('documents')
                .upload(fileName, file, { contentType: 'application/pdf', upsert: true });

            if (error) throw error;

            const { data: publicUrlData } = supabase.storage.from('documents').getPublicUrl(data.path);

            // Simulating month/year logic from file name or current date for demo
            const now = new Date();
            const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

            addStatement({
                id: Date.now().toString(),
                month: monthNames[now.getMonth()],
                year: now.getFullYear().toString(),
                accountName: 'Adv Plus Banking',
                accountNumber: '9064',
                accountId: 'acc1',
                date: `${monthNames[now.getMonth()].slice(0, 3)} ${now.getDate()}, ${now.getFullYear()}`,
                pdfUrl: publicUrlData.publicUrl
            });

        } catch (error) {
            console.error('Upload failed', error);
            alert('Upload failed. See console.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <Card className="mt-8">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                <CardTitle className="text-lg font-bold text-[#E31837]">Statements & Documents</CardTitle>
                <div className="relative">
                    <Button size="sm" variant="outline" className="border-[#004685] text-[#004685] hover:bg-blue-50">
                        <Plus className="h-4 w-4 mr-2" /> Add Statement
                    </Button>
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        disabled={isUploading}
                    />
                </div>
            </CardHeader>
            <CardContent className="pt-4">
                <div className="space-y-2">
                    {statements.map((stmt) => (
                        <div key={stmt.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded border border-transparent hover:border-gray-200 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="bg-red-100 p-2 rounded">
                                    <FileText className="h-5 w-5 text-[#E31837]" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">{stmt.month} {stmt.year}</p>
                                    <p className="text-xs text-gray-500">Statement - Custom</p>
                                </div>
                            </div>
                            <a
                                href={stmt.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-semibold text-[#004685] hover:underline"
                            >
                                View PDF
                            </a>
                        </div>
                    ))}
                    {statements.length === 0 && (
                        <p className="text-center text-gray-500 italic py-4">No statements available.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
