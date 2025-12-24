import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
    title: 'JournalMetrics - Eskul Jurnalistik',
    description: 'Website resmi ekskul jurnalistik sekolah.',
};

import { Providers } from '@/components/Providers';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id">
            <body className={`${outfit.className} antialiased scroll-smooth`}>
                <Providers>
                    <Toaster position="top-center" />
                    {children}
                </Providers>
            </body>
        </html>
    );
}
