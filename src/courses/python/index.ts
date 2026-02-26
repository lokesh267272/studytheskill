import { PYTHON_COURSE_GOAL, PYTHON_COURSE_MODULES } from './data';
import { PYTHON_SIDEBAR_MODULES } from './sidebarMeta';

export const PYTHON_VISUAL_SERIES = {
    id: 'python-visual-series',
    name: 'Python Visual Series',
    basePath: '/python-visual-series',
    goal: PYTHON_COURSE_GOAL,
    modules: PYTHON_SIDEBAR_MODULES,
    contentModules: PYTHON_COURSE_MODULES
} as const;

export * from './types';
