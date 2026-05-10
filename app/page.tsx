'use client';

import { SandboxProvider } from '@/context/SandboxContext';
import DashboardPage from '@/components/pages/DashboardPage';

export default function Home() {
  return (
    <SandboxProvider>
      <DashboardPage />
    </SandboxProvider>
  );
}
