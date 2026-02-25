import React from 'react';
import { CourseConfig } from '../../types';
import { DBMS_SIDEBAR_MODULES } from './sidebarMeta';

const LazyTopicPage = React.lazy(() =>
    import('./pages/TopicPage').then(m => ({ default: m.TopicPage }))
);

export const dbmsCourse: CourseConfig = {
    id: 'dbms',
    name: 'DBMS',
    basePath: '/dbms',
    color: '#04AA6D',
    sidebarTitle: (<>DBMS < br /> MASTER </>),
    modules: DBMS_SIDEBAR_MODULES,
    TopicPageComponent: LazyTopicPage,
    revisionPath: '/dbms/revision',
};
