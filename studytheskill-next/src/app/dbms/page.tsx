import { redirect } from 'next/navigation';
import { DBMS_SIDEBAR_MODULES } from '@/courses/dbms/sidebarMeta';

export default function DBMSIndexPage() {
    redirect(`/dbms/${DBMS_SIDEBAR_MODULES[0].topics[0].slug}`);
}
