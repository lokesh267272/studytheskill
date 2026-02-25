import React from 'react';
import { CourseConfig } from '../../types';
import { DSA_SIDEBAR_MODULES } from './sidebarMeta';

const LazyDSATopicPage = React.lazy(() =>
    import('./pages/TopicPage').then(m => ({ default: m.DSATopicPage }))
);

export const dsaCourse: CourseConfig = {
    id: 'dsa',
    name: 'DSA',
    basePath: '/dsa',
    color: '#FF5722',
    sidebarTitle: (<>DSA < br /> SKETCHY GUIDE</>),
    modules: DSA_SIDEBAR_MODULES,
    TopicPageComponent: LazyDSATopicPage,
};
