import { redirect } from 'next/navigation';
import { PYTHON_SIDEBAR_MODULES } from '@/courses/python/sidebarMeta';

export default function PythonIndexPage() {
    redirect(`/python-visual-series/${PYTHON_SIDEBAR_MODULES[0].topics[0].slug}`);
}
