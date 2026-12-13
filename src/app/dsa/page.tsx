import { CourseIndex } from '@/components/CourseIndex';
import { dsaCourse } from '@/courses/dsa/config';

export const metadata = {
    title: 'Data Structures and Algorithms course guide',
    description: 'Start by counting the work an algorithm does. Trace how arrays, lists, stacks and queues store the same data, then compare how trees, hash tables and search algorithms find it. Use the module summaries for revision.',
    alternates: { canonical: '/dsa' },
};

export default function CoursePage() {
    return <CourseIndex course={dsaCourse} introduction={metadata.description} />;
}
