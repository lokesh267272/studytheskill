import type { Metadata } from 'next';
import { DBMS_SIDEBAR_MODULES } from '@/courses/dbms/sidebarMeta';
import { TopicPage } from '@/courses/dbms/pages/TopicPage';

export function generateStaticParams() {
    return DBMS_SIDEBAR_MODULES.flatMap(m =>
        m.topics.map(t => ({ topicSlug: t.slug! }))
    );
}

export async function generateMetadata({ params }: { params: Promise<{ topicSlug: string }> }): Promise<Metadata> {
    const { topicSlug } = await params;

    if (topicSlug === 'revision') {
        return {
            title: 'DBMS Exam Revision – Flashcards & Checklist',
            description: 'Quick revision flashcards and confidence checklist for DBMS exam preparation.',
        };
    }

    const topic = DBMS_SIDEBAR_MODULES
        .flatMap(m => m.topics)
        .find(t => t.slug === topicSlug);
    if (!topic) return {};
    return {
        title: `${topic.title} – DBMS`,
        description: `Learn ${topic.title} in DBMS — interactive visuals, animations, and quizzes.`,
        openGraph: { title: topic.title, url: `/dbms/${topic.slug}` },
    };
}

export default function DBMSTopicRoute() {
    return <TopicPage />;
}
