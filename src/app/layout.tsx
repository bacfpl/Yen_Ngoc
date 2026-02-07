import './globals.css';
import type { Metadata } from 'next';
import { Inter, Dancing_Script, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
    title: 'Gửi người thương',
    description: 'Một món quà nhỏ dễ thương',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body className={`${inter.className} ${dancingScript.variable} ${playfair.variable}`}>{children}</body>
        </html>
    );
}
