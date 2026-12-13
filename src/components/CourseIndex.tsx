import Link from 'next/link';
import type { CourseConfig } from '@/types';

interface CourseIndexProps {
    course: CourseConfig;
    introduction: string;
}

export function CourseIndex({ course, introduction }: CourseIndexProps) {
    return (
        <article className="mx-auto max-w-4xl space-y-6 px-5 py-8 md:px-10">
            <h1 className="text-3xl font-bold tracking-tight">{course.name} course guide</h1>
            <p className="max-w-2xl leading-7 text-slate-700">{introduction}</p>
            {course.modules.map(module => (
                <section key={module.id} className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="mb-3 text-xl font-semibold">{module.title}</h2>
                    <ul className="grid gap-2 sm:grid-cols-2">
                        {module.topics.map(topic => (
                            <li key={topic.slug}>
                                <Link className="inline-block py-1 text-blue-800 underline underline-offset-4"
                                    href={course.basePath + '/' + topic.slug}>
                                    {topic.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </article>
    );
}
