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
    const moduleInfo = DSA_SIDEBAR_MODULES.find(m => m.topics.some(t => t.slug === topicSlug));
    const topic = moduleInfo?.topics.find(t => t.slug === topicSlug);
    if (!moduleInfo || !topic) return {};
    const subject = moduleInfo.title.replace(/^Module \d+: /, '');
    const title = subject + ' – ' + topic.title.replace(/^\d+\. /, '');
    
    const url = `https://studytheskill.com/dsa/${topic.slug}`;
    
    return {
        title: `${title} – DSA`,
        description: `Learn ${title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`,
        keywords: ['DSA', 'Data Structures', 'Algorithms', topic.title, 'Computer Science', 'Visualizations', 'Interview Prep'],
        alternates: {
            canonical: url
        },
        openGraph: {
            title: `${title} – DSA | StudyTheSkill`,
            description: `Learn ${title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`,
            url: url,
            type: 'article',
            siteName: 'StudyTheSkill'
        },
        twitter: {
            card: 'summary_large_image',
            title: `${title} – DSA`,
            description: `Learn ${title} in Data Structures & Algorithms — interactive visuals, code examples, and quizzes.`
        }
    };
}

export default function DSATopicRoute() {
    return <DSATopicPage />;
}
