import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSEO } from '../../../hooks/useSEO';
import { AnimationRenderer } from '../animations/AnimationRenderer';
import { PYTHON_COURSE_MODULES } from '../data';
import type { PythonLesson } from '../types';

const BASE_PATH = '/python-visual-series';
const ALL_LESSONS = PYTHON_COURSE_MODULES.flatMap(module => module.topics as PythonLesson[]);
const FIRST_LESSON = ALL_LESSONS[0];

export const PythonTopicPage = () => {
    const { topicSlug } = useParams();

    if (!FIRST_LESSON) {
        return (
            <div className="p-8 text-center text-red-600">
                Python course data is missing.
            </div>
        );
    }

    if (!topicSlug) {
        return <Navigate to={`${BASE_PATH}/${FIRST_LESSON.slug}`} replace />;
    }

    const currentLessonIndex = ALL_LESSONS.findIndex(lesson => lesson.slug === topicSlug);
    const currentLesson = currentLessonIndex >= 0 ? ALL_LESSONS[currentLessonIndex] : undefined;

    if (!currentLesson) {
        return <Navigate to={`${BASE_PATH}/${FIRST_LESSON.slug}`} replace />;
    }

    const previousLesson = currentLessonIndex > 0 ? ALL_LESSONS[currentLessonIndex - 1] : undefined;
    const nextLesson = currentLessonIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentLessonIndex + 1] : undefined;
    const moduleTitle = PYTHON_COURSE_MODULES.find(module => module.topics.some(topic => topic.id === currentLesson.id))?.title;

    useSEO({
        title: `${currentLesson.title} - Python Visual Series`,
        description: currentLesson.explanation,
        path: `${BASE_PATH}/${currentLesson.slug}/`
    });

    return (
        <motion.div
            key={currentLesson.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            className="mx-auto max-w-5xl space-y-6 p-4 md:p-8 lg:p-10"
        >
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                    {moduleTitle || 'Python Visual Series'}
                </p>
                <h1 className="mb-3 text-2xl font-black text-slate-900 md:text-4xl">
                    {currentLesson.title}
                </h1>
                <p className="text-slate-700 md:text-lg">{currentLesson.explanation}</p>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                    Key Points
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-slate-700">
                    {currentLesson.keyPoints.map(point => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                    Visual Walkthrough
                </h2>
                <AnimationRenderer animationType={currentLesson.animationType} />
            </section>

            {currentLesson.hasEditor && (
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                    <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                        Editor Starter (Static)
                    </h2>
                    <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 text-sm text-emerald-300">
                        {currentLesson.starterCode || '# Starter code not provided'}
                    </pre>
                    {currentLesson.expectedOutput && (
                        <div className="mt-4">
                            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                                Expected Output
                            </p>
                            <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                                {currentLesson.expectedOutput}
                            </pre>
                        </div>
                    )}
                </section>
            )}

            {currentLesson.practice && (
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                    <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                        {currentLesson.practice.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">{currentLesson.practice.instructions}</p>
                    <div className="mt-4 space-y-3">
                        {currentLesson.practice.exercises.map(exercise => (
                            <div key={exercise.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                                <p className="mb-2 text-sm font-semibold text-slate-800">{exercise.prompt}</p>
                                <pre className="overflow-x-auto rounded border border-slate-200 bg-slate-900 p-3 text-xs text-emerald-300">
                                    {exercise.starterCode}
                                </pre>
                                {exercise.expectedOutput && (
                                    <p className="mt-2 text-xs text-slate-600">
                                        Expected: {exercise.expectedOutput}
                                    </p>
                                )}
                                {exercise.hint && (
                                    <p className="mt-1 text-xs text-blue-600">Hint: {exercise.hint}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <nav className="flex items-center justify-between gap-3">
                <div>
                    {previousLesson && (
                        <Link
                            to={`${BASE_PATH}/${previousLesson.slug}`}
                            className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                            Previous Lesson
                        </Link>
                    )}
                </div>
                <div>
                    {nextLesson && (
                        <Link
                            to={`${BASE_PATH}/${nextLesson.slug}`}
                            className="inline-flex rounded-lg border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            Next Lesson
                        </Link>
                    )}
                </div>
            </nav>
        </motion.div>
    );
};
