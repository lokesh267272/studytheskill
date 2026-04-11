import { CourseConfig } from '../../types';
import { DSA_SIDEBAR_MODULES } from './sidebarMeta';

export const dsaCourse: CourseConfig = {
    id: 'dsa',
    name: 'DSA',
    basePath: '/dsa',
    color: '#FF5722',
    sidebarTitle: (<>DSA<br />SKETCHY GUIDE</>),
    modules: DSA_SIDEBAR_MODULES,
};
