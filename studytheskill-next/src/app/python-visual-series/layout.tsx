import { CourseLayout } from '@/components/CourseLayout';
import { pythonCourse } from '@/courses/python/config';

export default function PythonLayout({ children }: { children: React.ReactNode }) {
    return <CourseLayout course={pythonCourse}>{children}</CourseLayout>;
}
