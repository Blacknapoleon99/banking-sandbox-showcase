'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AssetManager } from '@/components/features/AssetManager';
import { SandboxProvider } from '@/context/SandboxContext';

export default function SettingsPage() {
    return (
        <SandboxProvider>
            <DashboardLayout>
                <div className="max-w-2xl mx-auto space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
                        <p className="text-gray-500">Manage your sandbox environment and assets.</p>
                    </div>

                    <AssetManager />

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-yellow-800">
                        <strong>Note:</strong> This is a local sandbox environment. Changes might not persist if you refresh the page unless connected to Supabase Database.
                    </div>
                </div>
            </DashboardLayout>
        </SandboxProvider>
    );
}
