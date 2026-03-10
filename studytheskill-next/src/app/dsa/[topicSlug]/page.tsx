import type { Metadata } from 'next';
import { DSA_SIDEBAR_MODULES } from '@/courses/dsa/sidebarMeta';
import { DSATopicPage } from '@/courses/dsa/pages/TopicPage';

export function generateStaticParams() {
    return DSA_SIDEBAR_MODULES.flatMap(m =>
        m.topics.map(t => ({ topicSlug: t.slug! }))
    );
}

export async function generateMetadata({ params }: { params: Promise<{ topicSlug: string }> }): Promise<Metadata> {
    const { topicSlug } = await params;
    const topic = DSA_SIDEBAR_MODULES
        .flatMap(m => m.topics)
        .find(t => t.slug === topicSlug);
    if (!topic) return {};
    return {
        title: `${topic.title} – DSA`,
        description: `Learn ${topic.title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`,
        openGraph: { title: topic.title, url: `/dsa/${topic.slug}` },
    };
}

export default function DSATopicRoute() {
    return <DSATopicPage />;
}
