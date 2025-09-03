
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { AuthProvider, AuthLayout } from '@/app/admin/auth';
import { usePathname } from 'next/navigation';


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// While the root layout is a client component, we can still define metadata
// export const metadata: Metadata = {
//   title: 'GoogDocs',
//   description: 'Free Templates for Google Docs',
// };

function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminRoute = pathname.startsWith('/admin');

    if (isAdminRoute) {
        return <AuthLayout>{children}</AuthLayout>;
    }

    return (
        <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
        <head>
          <title>GoogDocs</title>
          <meta name="description" content="Free Templates for Google Docs" />
        </head>
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.variable)}>
        <AuthProvider>
            <AppLayout>
                {children}
            </AppLayout>
           <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
