export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f8f9fa] text-slate-800 gap-6 p-8">
      <h1 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-inter)' }}>
        StudyTheSkill — Next.js Migration
      </h1>
      <p className="text-xl text-slate-600" style={{ fontFamily: 'var(--font-hand)' }}>
        Phase 1 complete — fonts, metadata, and global styles are live.
      </p>
      <code className="text-sm bg-slate-100 px-4 py-2 rounded border border-slate-300" style={{ fontFamily: 'var(--font-code)' }}>
        Inter · Fira Code · Patrick Hand
      </code>
    </div>
  );
}
