import React from 'react';

export interface AnimationFrame {
    id: number;
    description: string;
}

export interface LayoutContextType {
    isSidebarCollapsed: boolean;
    setIsSidebarCollapsed: (collapsed: boolean) => void;
    sidebarOpen?: boolean;
    setSidebarOpen?: (open: boolean) => void;
}

export interface MCQ {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
}

export interface Topic {
    id: string;
    title: string;
    slug?: string;
    definition?: string;
    why?: string;
    example?: string;
    story?: string; // New: Narrative deep dive
    revisionHook?: string;
    breakdown?: {
        label: string;
        text: string;
        icon?: string;
    }[];
    mcqs?: MCQ[];
    // Allow course-specific extensions
    [key: string]: any;
}

export interface Module {
    id: string;
    title: string;
    priority: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
    topics: Topic[];
}

export interface FlashCard {
    front: string;
    back: string;
    category: string;
}

export interface CourseConfig {
    id: string;
    name: string;
    basePath: string;
    color: string;
    sidebarTitle: React.ReactNode;
    modules: Module[];
    TopicPageComponent: React.ComponentType;
    revisionPath?: string;
}
