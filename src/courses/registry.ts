import { CourseConfig } from '../types';
import { dbmsCourse } from './dbms/config';
import { dsaCourse } from './dsa/config';
import { pythonCourse } from './python/config';

export const COURSES: CourseConfig[] = [dbmsCourse, dsaCourse, pythonCourse];
