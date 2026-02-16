import React from 'react';
import { CourseConfig } from '../../types';
import { COURSE_MODULES } from './data';
import { TopicPage } from './pages/TopicPage';

export const dbmsCourse: CourseConfig = {
    id: 'dbms',
    name: 'DBMS',
    basePath: '/dbms',
    color: '#04AA6D',
    sidebarTitle: (<>DBMS < br /> MASTER </>),
    modules: COURSE_MODULES,
    TopicPageComponent: TopicPage,
    revisionPath: '/dbms/revision',
};
