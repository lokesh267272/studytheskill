import React from 'react';
import { CourseConfig } from '../../types';
import { PYTHON_COURSE_GOAL, PYTHON_COURSE_MODULES } from './data';
import { PYTHON_SIDEBAR_MODULES } from './sidebarMeta';

const LazyPythonTopicPage = React.lazy(() =>
    import('./pages/TopicPage').then(m => ({ default: m.PythonTopicPage }))
);

export const pythonCourse: CourseConfig = {
    id: 'python',
    name: 'Python Visual Series',
    basePath: '/python-visual-series',
    color: '#3776AB',
    sidebarTitle: 'PYTHON VISUAL SERIES',
    modules: PYTHON_SIDEBAR_MODULES,
    TopicPageComponent: LazyPythonTopicPage
};

export const PYTHON_VISUAL_SERIES = {
    id: pythonCourse.id,
    name: pythonCourse.name,
    basePath: pythonCourse.basePath,
    goal: PYTHON_COURSE_GOAL,
    modules: PYTHON_SIDEBAR_MODULES,
    contentModules: PYTHON_COURSE_MODULES
} as const;

export * from './types';
