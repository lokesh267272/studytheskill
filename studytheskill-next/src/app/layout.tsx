import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'StudyTheSkill – Learn DBMS & DSA with Interactive Visuals',
  description:
    'Master DBMS and Data Structures & Algorithms through hand-drawn visuals, interactive animations, and quizzes. Free, beginner-friendly CS learning platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
