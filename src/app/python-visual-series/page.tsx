import { CourseIndex } from '@/components/CourseIndex';
import { pythonCourse } from '@/courses/python/config';

export const metadata = {
    title: 'Python Visual Series course guide',
    description: 'Begin with a short program and run it in the browser. Follow the values through memory, decisions and loops. Then use collections, functions and classes to build larger programs. Try predicting the output before pressing Run.',
    alternates: { canonical: '/python-visual-series' },
};

export default function CoursePage() {
    return <CourseIndex course={pythonCourse} introduction={metadata.description} />;
}
