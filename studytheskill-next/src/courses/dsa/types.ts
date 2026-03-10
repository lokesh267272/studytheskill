import React from 'react';
import { Topic, MCQ } from '../../types';

export enum SectionType {
    INTRO = 'INTRO',
    CONCEPT = 'CONCEPT',
    VISUALIZATION = 'VISUALIZATION',
    QUIZ = 'QUIZ',
    SUMMARY = 'SUMMARY'
}

export type { MCQ };

export interface DSATopic extends Topic {
    module: string; // Grouping
    shortTitle: string; // Concept/Nav title
    type: SectionType;
    content?: React.ReactNode; // Optional legacy support
    animationType?: string; // For visualizations
}

// Alias for backward compatibility if needed, but we should use DSATopic
export type ContentSection = DSATopic;
