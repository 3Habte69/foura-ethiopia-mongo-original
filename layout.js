import './globals.css';

export const metadata = {
  title: 'FouraEthiopia – MongoDB + Next.js',
  description: 'Ready-to-deploy starter on Vercel using MongoDB (Node.js).'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <div className="container py-5 flex items-center justify-between">
            <a href="/" className="text-xl font-bold">FouraEthiopia</a>
            <nav className="flex gap-4 text-sm">
              <a className="hover:underline" href="/">Home</a>
              <a className="hover:underline" href="/about">About</a>
              <a className="hover:underline" href="/dashboard">Dashboard</a>
              <a className="hover:underline" href="https://vercel.com" target="_blank">Vercel</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer>© {new Date().getFullYear()} FouraEthiopia. Built with Next.js + MongoDB on Vercel.</footer>
      </body>
    </html>
  );
}
