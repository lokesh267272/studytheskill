import { CourseLayout } from '@/components/CourseLayout';
import { dsaCourse } from '@/courses/dsa/config';

export default function DSALayout({ children }: { children: React.ReactNode }) {
    return <CourseLayout course={dsaCourse}>{children}</CourseLayout>;
}
