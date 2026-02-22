import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'AI Solutions & Consulting Portfolio',
  description: 'Expert AI architecture, consulting, and strategic guidance for businesses.',
  openGraph: {
    title: 'AI Solutions & Consulting Portfolio',
    description: 'Expert AI architecture, consulting, and strategic guidance for businesses.',
    url: 'https://yourportfolio.com',
    siteName: 'AI Solutions Portfolio',
    images: [
      {
        url: 'https://yourportfolio.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="icon" href="/favicon.ico" />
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