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
    
    const url = `https://studytheskill.com/python-visual-series/${topic.slug}`;
    
    return {
        title: `${topic.title} – Python Visual Series`,
        description: `Learn ${topic.title} in Python — interactive animations, code editor, and visual explanations.`,
        keywords: ['Python', 'Programming', 'Visual Learning', topic.title, 'Animations', 'Interactive Python', 'Code Editor'],
        alternates: {
            canonical: url
        },
        openGraph: {
            title: `${topic.title} – Python | StudyTheSkill`,
            description: `Learn ${topic.title} in Python — interactive animations, code editor, and visual explanations.`,
            url: url,
            type: 'article',
            siteName: 'StudyTheSkill'
        },
        twitter: {
            card: 'summary_large_image',
            title: `${topic.title} – Python`,
            description: `Learn ${topic.title} in Python — interactive animations, code editor, and visual explanations.`,
        }
    };
}

export default function PythonTopicRoute() {
    return <PythonTopicPage />;
}
