import { CourseConfig } from '../types';
import { dbmsCourse } from './dbms';
import { dsaCourse } from './dsa';

export const COURSES: CourseConfig[] = [dbmsCourse, dsaCourse];
