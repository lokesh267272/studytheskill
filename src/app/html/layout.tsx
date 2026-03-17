import { CourseLayout } from '@/components/CourseLayout';
import { htmlCourse } from '@/courses/html/config';

export default function HTMLLayout({ children }: { children: React.ReactNode }) {
    return <CourseLayout course={htmlCourse}>{children}</CourseLayout>;
}
