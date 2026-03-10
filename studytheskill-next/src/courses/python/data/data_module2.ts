import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module2Telugu } from './data_module2_telugu';

const MODULE_TITLE = 'Module 2: Variables & Memory';

export const PYTHON_MODULE2_GOAL =
    'Understand how computers store data in memory and how variables work.';

const module2Lessons: PythonLesson[] = [
    {
        id: 'py-m2-l1',
        title: 'What is Memory?',
        slug: 'what-is-memory',
        explanation:
            'A computer has memory (RAM) made up of tiny numbered cells. Each cell can hold a piece of data. Variables give friendly names to these cells so your program can store a value once and use it many times without remembering raw addresses.',
        keyPoints: [
            'RAM is a grid of numbered storage cells.',
            'Variables are labels that point to memory cells.',
            'Storing a value means writing data into a specific cell.'
        ],
        hasEditor: false,
        animationType: 'memory-grid'
    },
    {
        id: 'py-m2-bits-bytes',
        title: 'Bits & Bytes Storage',
        slug: 'bits-and-bytes-storage',
        explanation:
            'A computer’s memory stores all data as numbers using binary (1s and 0s). The smallest piece of data is a "bit" (0 or 1). Eight bits grouped together form a "byte", which can represent any number from 0 to 255. Interact with the bits below to see how binary forms standard decimal numbers in memory.',
        keyPoints: [
            'A bit is the smallest unit of data (0 or 1).',
            'A byte is a group of 8 bits.',
            'Each bit position represents a power of 2 (1, 2, 4, 8, ... 128).'
        ],
        hasEditor: false,
        animationType: 'bits-and-bytes'
    },
    {
        id: 'py-m2-l2',
        title: 'What is a Variable?',
        slug: 'what-is-a-variable',
        explanation:
            'A variable is a name that points to a value stored in memory. Think of it as a label you stick on a box — the label is the variable name, and the data inside the box is the value. When you write x = 10, Python creates a box in memory, puts 10 inside, and attaches the label "x" so you can find it later.',
        keyPoints: [
            'A variable is a name pointing to a value.',
            'It acts as a label for a memory location.',
            'x = 10 means: create a box, store 10, label it x.'
        ],
        hasEditor: false,
        animationType: 'variable-box'
    },
    {
        id: 'py-m2-l3',
        title: 'Variable Assignment',
        slug: 'variable-assignment',
        explanation:
            'Assignment is the act of connecting a name to a value. When you write x = 10, Python first creates the value 10 in memory, then creates a label called x, and finally binds the label to that value. The = sign does not mean "equals" in math — it means "assign this value to this name."',
        keyPoints: [
            'x = 10 means: assign the value 10 to the name x.',
            'Python creates the value first, then binds the name to it.',
            'The = sign is the assignment operator, not a math equality check.'
        ],
        hasEditor: false,
        animationType: 'variable-assignment'
    },
    {
        id: 'py-m2-l4',
        title: 'Reassigning Variables',
        slug: 'reassigning-variables',
        explanation:
            'When you write x = 20 after x = 10, Python does not change the 10. It creates a brand-new object 20 in a different memory location, then moves the label x to point at it. The old 10, now unlabelled, is automatically deleted by garbage collection. This is why reassignment is "moving the label," not "editing the box."',
        keyPoints: [
            'Reassignment creates a new object in memory — it does not edit the old one.',
            'The variable label detaches from the old value and points to the new one.',
            'The old, unreferenced value is automatically garbage-collected by Python.'
        ],
        hasEditor: false,
        animationType: 'reassignment'
    },
    {
        id: 'py-m2-l5',
        title: 'Naming Rules',
        slug: 'naming-rules',
        explanation:
            'Python variable names must start with a letter or underscore, and can only contain letters, digits, and underscores. Names are case-sensitive, so "score" and "Score" are different variables. You cannot use Python reserved keywords like class, if, or return as variable names.',
        keyPoints: [
            'Must start with a letter (a–z, A–Z) or underscore (_).',
            'Can contain letters, digits (0–9), and underscores only.',
            'Names are case-sensitive: score ≠ Score ≠ SCORE.',
            'Cannot use Python keywords like class, if, for, return.'
        ],
        hasEditor: false,
        animationType: 'naming-rules'
    }
];

export const PYTHON_MODULE2: Module = {
    id: 'py-m2',
    title: MODULE_TITLE,
    priority: 2,
    topics: module2Lessons
};

// Merge Telugu content
PYTHON_MODULE2.topics = PYTHON_MODULE2.topics.map(topic => ({
    ...topic,
    telugu: module2Telugu[topic.id]
}));
