import { CourseIndex } from '@/components/CourseIndex';
import { dbmsCourse } from '@/courses/dbms/config';

export const metadata = {
    title: 'DBMS course guide',
    description: 'Start with a school database and learn why tables need keys. Follow the roadmap through relationships and normalization, then try transactions, SQL queries, joins and indexes. Open a topic to step through the whiteboard or check your understanding with a quiz.',
    alternates: { canonical: '/dbms' },
};

export default function CoursePage() {
    return <CourseIndex course={dbmsCourse} introduction={metadata.description} />;
}
