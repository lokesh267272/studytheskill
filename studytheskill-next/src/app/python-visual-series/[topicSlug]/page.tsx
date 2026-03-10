import type { Metadata } from 'next';
import { PYTHON_SIDEBAR_MODULES } from '@/courses/python/sidebarMeta';
import { PythonTopicPage } from '@/courses/python/pages/TopicPage';

export function generateStaticParams() {
    return PYTHON_SIDEBAR_MODULES.flatMap(m =>
        m.topics.map(t => ({ topicSlug: t.slug! }))
    );
}

export async function generateMetadata({ params }: { params: Promise<{ topicSlug: string }> }): Promise<Metadata> {
    const { topicSlug } = await params;
    const topic = PYTHON_SIDEBAR_MODULES
        .flatMap(m => m.topics)
        .find(t => t.slug === topicSlug);
    if (!topic) return {};
    return {
        title: `${topic.title} – Python Visual Series`,
        description: `Learn ${topic.title} in Python — interactive animations, code editor, and visual explanations.`,
        openGraph: { title: topic.title, url: `/python-visual-series/${topic.slug}` },
    };
}

export default function PythonTopicRoute() {
    return <PythonTopicPage />;
}
