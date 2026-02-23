import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'DS',
  description: 'AI Solutions Architect & Strategy Consultant helping leaders turn AI into ROI.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon-64.png',
  },
  openGraph: {
    title: 'Danish Shakil — AI Solutions Architect',
    description: 'AI Solutions Architect & Strategy Consultant helping leaders turn AI into ROI.',
    url: 'https://danishakil.com',
    siteName: 'Danish Shakil',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon-64.png" />
      </head>
      <body className="bg-white text-black">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}