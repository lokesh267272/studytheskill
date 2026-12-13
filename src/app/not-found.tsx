import Link from 'next/link';
import { Database, Binary, Code } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center px-4 text-center">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-lg w-full border border-slate-100">
        <div className="w-20 h-20 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-black">404</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-4">Page Not Found</h1>
        <p className="text-slate-500 mb-8 font-medium">
          We looked everywhere, but we couldn't find the topic or page you were looking for.
        </p>
        
        <div className="space-y-3">
          <Link href="/dbms/dbms-learning-roadmap" className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:border-[#047857] hover:bg-emerald-50 transition-colors group">
            <div className="bg-[#047857] p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
              <Database size={20} />
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-800">DBMS Course</div>
              <div className="text-xs text-slate-500">Database Management Systems</div>
            </div>
          </Link>

          <Link href="/dsa/roadmap-learning-path-learning-roadmap" className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:border-[#c2410c] hover:bg-orange-50 transition-colors group">
            <div className="bg-[#c2410c] p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
              <Binary size={20} />
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-800">DSA Course</div>
              <div className="text-xs text-slate-500">Data Structures & Algorithms</div>
            </div>
          </Link>

          <Link href="/python-visual-series/what-is-programming" className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-colors group">
            <div className="bg-blue-600 p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
              <Code size={20} />
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-800">Python Series</div>
              <div className="text-xs text-slate-500">Visual Python Programming</div>
            </div>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <Link href="/" className="text-sm font-bold text-slate-600 hover:text-slate-900 underline underline-offset-4">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
