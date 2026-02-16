import React from 'react';
import { MCQ } from '../../types';

export enum SectionType {
    INTRO = 'INTRO',
    CONCEPT = 'CONCEPT',
    VISUALIZATION = 'VISUALIZATION',
    QUIZ = 'QUIZ',
    SUMMARY = 'SUMMARY'
}

export type { MCQ };

export interface ContentSection {
    id: string;
    module: string; // New field to group sections
    title: string;
    shortTitle: string; // For sidebar
    type: SectionType;
    content: React.ReactNode;
    mcqs?: MCQ[];
}