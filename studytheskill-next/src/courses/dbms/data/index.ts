import { Module } from '../../../types';
import { roadmapModule } from './data_module_roadmap';
import { module1 } from './data_module1';
import { module2 } from './data_module2';
import { module3 } from './data_module3';
import { module4 } from './data_module4';
import { module5 } from './data_module5';
import { module6 } from './data_module6';
import { module7 } from './data_module7';
import { module8 } from './data_module8';
import { module9 } from './data_module9';
import { module10 } from './data_module10';

export const COURSE_MODULES: Module[] = [
    roadmapModule,
    module1,
    module2,
    module3,
    module4,
    module5,
    module6,
    module7,
    module8,
    module9,
    module10
];

export * from './flashcards';
