import { Topic } from '../../types';
import { PythonAnimationType } from './animations/types';

export interface PythonPracticeExercise {
    id: string;
    prompt: string;
    solution: string;
    explanation: string;
    starterCode: string;
    expectedOutput?: string;
    hint?: string;
}

export interface PythonPracticeSet {
    title: string;
    instructions: string;
    exercises: PythonPracticeExercise[];
}

export interface PythonLesson extends Topic {
    explanation: string;
    keyPoints: string[];
    hasEditor: boolean;
    starterCode?: string;
    expectedOutput?: string;
    animationType: PythonAnimationType;
    practice?: PythonPracticeSet;
    telugu?: {
        explanation: string;
        keyPoints: string[];
    };
}
