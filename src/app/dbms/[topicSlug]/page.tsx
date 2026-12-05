import type { Metadata } from 'next';
import { DBMS_SIDEBAR_MODULES } from '@/courses/dbms/sidebarMeta';
import { TopicPage } from '@/courses/dbms/pages/TopicPage';

export function generateStaticParams() {
    const topics = DBMS_SIDEBAR_MODULES.flatMap(m =>
        m.topics.map(t => ({ topicSlug: t.slug! }))
    );
    return [...topics, { topicSlug: 'revision' }];
}

export async function generateMetadata({ params }: { params: Promise<{ topicSlug: string }> }): Promise<Metadata> {
    const { topicSlug } = await params;

    if (topicSlug === 'revision') {
        return {
            title: 'DBMS Exam Revision – Flashcards & Checklist',
            description: 'Quick revision flashcards and confidence checklist for DBMS exam preparation.',
            alternates: {
                canonical: `https://studytheskill.com/dbms/revision`
            }
        };
    }

    const topic = DBMS_SIDEBAR_MODULES
        .flatMap(m => m.topics)
        .find(t => t.slug === topicSlug);
    if (!topic) return {};
    
    const url = `https://studytheskill.com/dbms/${topic.slug}`;
    
    return {
        title: `${topic.title} – DBMS`,
        description: `Learn ${topic.title} in DBMS — interactive visuals, animations, and quizzes.`,
        keywords: ['DBMS', 'Database Management Systems', topic.title, 'Computer Science', 'Interactive Learning', 'Visuals', 'Tutorial'],
        alternates: {
            canonical: url
        },
        openGraph: { 
            title: `${topic.title} – DBMS | StudyTheSkill`, 
            description: `Learn ${topic.title} in DBMS — interactive visuals, animations, and quizzes.`,
            url: url,
            type: 'article',
            siteName: 'StudyTheSkill'
        },
        twitter: {
            card: 'summary_large_image',
            title: `${topic.title} – DBMS`,
            description: `Learn ${topic.title} in DBMS — interactive visuals, animations, and quizzes.`
        }
    };
}

export default function DBMSTopicRoute() {
    return <TopicPage />;
}
