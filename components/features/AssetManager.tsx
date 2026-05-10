'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export function AssetManager() {
    const [logoUrl, setLogoUrl] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        setIsUploading(true);
        const file = e.target.files[0];
        const fileName = `assets/logo-${Date.now()}-${file.name.replace(/\s/g, '-')}`;

        try {
            const { data, error } = await supabase.storage
                .from('documents') // Re-using documents bucket for simplicity in sandbox
                .upload(fileName, file, {
                    contentType: file.type,
                    upsert: true
                });

            if (error) {
                throw error;
            }

            // Get public URL
            const { data: publicUrlData } = supabase.storage
                .from('documents')
                .getPublicUrl(data.path);

            setLogoUrl(publicUrlData.publicUrl);

        } catch (error) {
            console.error('Error uploading logo:', error);
            alert('Upload failed. Check console.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Brand Assets</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="text-sm font-medium text-gray-500">Bank Logo</div>

                    {logoUrl ? (
                        <div className="relative w-fit group">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={logoUrl} alt="Bank Logo" className="h-16 object-contain border rounded p-2 bg-white" />
                            <button
                                onClick={() => setLogoUrl(null)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="h-3 w-3" />
                            </button>
                            <p className="text-xs text-green-600 mt-1">Logo Active</p>
                        </div>
                    ) : (
                        <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors">
                            <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500 mb-2">Upload your bank logo</p>
                            <div className="relative">
                                <Button variant="outline" size="sm" disabled={isUploading}>
                                    {isUploading ? 'Uploading...' : 'Select File'}
                                </Button>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleUpload}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                            <p className="text-xs text-gray-400 mt-2">PNG or SVG recommended</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
