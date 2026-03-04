import { CourseConfig } from '../types';
import { dbmsCourse } from './dbms';
import { dsaCourse } from './dsa';
import { pythonCourse } from './python';

export const COURSES: CourseConfig[] = [dbmsCourse, dsaCourse, pythonCourse];
