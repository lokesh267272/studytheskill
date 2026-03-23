import { redirect } from 'next/navigation';
import { HTML_SIDEBAR_MODULES } from '@/courses/html/sidebarMeta';

export default function HTMLIndexPage() {
    redirect(`/html/${HTML_SIDEBAR_MODULES[0].topics[0].slug}`);
}
