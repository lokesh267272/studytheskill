import React from 'react';
import { CourseConfig } from '../../types';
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

export * from './types';
