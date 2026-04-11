import { CourseConfig } from '../../types';
import { DBMS_SIDEBAR_MODULES } from './sidebarMeta';

export const dbmsCourse: CourseConfig = {
    id: 'dbms',
    name: 'DBMS',
    basePath: '/dbms',
    color: '#04AA6D',
    sidebarTitle: (<>DBMS<br />MASTER</>),
    modules: DBMS_SIDEBAR_MODULES,
    revisionPath: '/dbms/revision',
};
