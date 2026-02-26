import { Topic } from '../../types';

export interface PythonPracticeExercise {
    id: string;
    prompt: string;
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
    animationType: string;
    practice?: PythonPracticeSet;
}
