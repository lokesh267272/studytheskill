import type { Metadata } from 'next';
import { HTML_SIDEBAR_MODULES } from '@/courses/html/sidebarMeta';
import { HTMLTopicPage } from '@/courses/html/pages/TopicPage';

export function generateStaticParams() {
    return HTML_SIDEBAR_MODULES.flatMap(m =>
        m.topics.map(t => ({ topicSlug: t.slug! }))
    );
}

export async function generateMetadata({ params }: { params: Promise<{ topicSlug: string }> }): Promise<Metadata> {
    const { topicSlug } = await params;
    const topic = HTML_SIDEBAR_MODULES
        .flatMap(m => m.topics)
        .find(t => t.slug === topicSlug);
    if (!topic) return {};
    
    const url = `https://studytheskill.com/html/${topic.slug}`;
    
    return {
        title: `${topic.title} – HTML Visual Series`,
        description: `Learn ${topic.title} in HTML — interactive, visual explanations.`,
        keywords: ['HTML', 'Web Development', 'Visual Learning', topic.title],
        alternates: {
            canonical: url
        },
        openGraph: {
            title: `${topic.title} – HTML | StudyTheSkill`,
            description: `Learn ${topic.title} in HTML — interactive, visual explanations.`,
            url: url,
            type: 'article',
            siteName: 'StudyTheSkill'
        },
        twitter: {
            card: 'summary_large_image',
            title: `${topic.title} – HTML`,
            description: `Learn ${topic.title} in HTML — interactive, visual explanations.`,
        }
    };
}

export default function HTMLTopicRoute() {
    return <HTMLTopicPage />;
}
