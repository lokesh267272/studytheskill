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
    
    const url = `https://studytheskill.com/dsa/${topic.slug}`;
    
    return {
        title: `${topic.title} – DSA`,
        description: `Learn ${topic.title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`,
        keywords: ['DSA', 'Data Structures', 'Algorithms', topic.title, 'Computer Science', 'Visualizations', 'Interview Prep'],
        alternates: {
            canonical: url
        },
        openGraph: {
            title: `${topic.title} – DSA | StudyTheSkill`,
            description: `Learn ${topic.title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`,
            url: url,
            type: 'article',
            siteName: 'StudyTheSkill'
        },
        twitter: {
            card: 'summary_large_image',
            title: `${topic.title} – DSA`,
            description: `Learn ${topic.title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`
        }
    };
}

export default function DSATopicRoute() {
    return <DSATopicPage />;
}
