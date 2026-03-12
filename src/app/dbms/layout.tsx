import { CourseLayout } from '@/components/CourseLayout';
import { dbmsCourse } from '@/courses/dbms/config';

export default function DBMSLayout({ children }: { children: React.ReactNode }) {
    return <CourseLayout course={dbmsCourse}>{children}</CourseLayout>;
}
