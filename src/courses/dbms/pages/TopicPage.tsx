"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import { COURSE_MODULES } from '../data';
import { TopicViewer } from './TopicViewer';
import { RevisionView } from './RevisionView';
import { ErrorBoundary } from '../../../components/ErrorBoundary';

export const TopicPage = () => {
    const params = useParams();
    const topicSlug = params?.topicSlug as string | undefined;

    if (topicSlug === 'revision') {
        return <RevisionView />;
    }

    const allTopics = COURSE_MODULES.flatMap(m => m.topics);
    const foundTopic = allTopics.find(t => t.slug === topicSlug);

    if (!foundTopic) {
        const firstTopic = COURSE_MODULES[0].topics[0];
        if (!topicSlug) {
            if (typeof window !== 'undefined') {
                window.location.href = `/dbms/${firstTopic.slug!}`;
            }
            return null;
        }

        return (
            <div className="p-8 text-center text-red-500">
                Topic not found: {topicSlug}
                <div className="mt-4">
                    <a href={`/dbms/${firstTopic.slug!}`} className="text-blue-500 underline">Go to Home</a>
                </div>
            </div>
        );
    }

    return (
        <ErrorBoundary name={`TopicViewer (${foundTopic.title})`}>
            <TopicViewer topic={foundTopic} />
        </ErrorBoundary>
    );
};
