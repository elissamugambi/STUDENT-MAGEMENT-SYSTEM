import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      </div>

      <div className="relative text-center">
        <div className="mb-8">
          <div className="text-9xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent mb-4">
            404
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-slate-300 mb-8 text-lg">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        <Card className="bg-white/10 backdrop-blur-xl border-white/20 w-full max-w-md mx-auto mb-8 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-warning-400 flex-shrink-0 mt-1">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path d="M12 7v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="text-left">
                <p className="text-white font-semibold mb-2">Need help?</p>
                <p className="text-slate-300 text-sm">
                  Try going back to the home page or use the navigation menu.
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-2 px-6 rounded-lg transition-all w-full justify-center"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 21V12h6v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Home
            </Link>
          </CardContent>
        </Card>

        <p className="text-slate-400 text-sm">
          Error code: 404 | <Link href="/" className="text-primary-400 hover:text-primary-300">Contact support</Link>
        </p>
      </div>
    </div>
  );
}
