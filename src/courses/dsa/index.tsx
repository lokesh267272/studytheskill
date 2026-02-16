import React from 'react';
import { CourseConfig } from '../../types';
import { DSA_MODULES } from './data/dsaMeta';
import { DSATopicPage } from './pages/TopicPage';

export const dsaCourse: CourseConfig = {
    id: 'dsa',
    name: 'DSA',
    basePath: '/dsa',
    color: '#FF5722',
    sidebarTitle: (<>DSA < br /> SKETCHY GUIDE</>),
    modules: DSA_MODULES,
    TopicPageComponent: DSATopicPage,
};
