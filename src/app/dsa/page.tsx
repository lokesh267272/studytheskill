import { redirect } from 'next/navigation';
import { DSA_SIDEBAR_MODULES } from '@/courses/dsa/sidebarMeta';

export default function DSAIndexPage() {
    redirect(`/dsa/${DSA_SIDEBAR_MODULES[0].topics[0].slug}`);
}
