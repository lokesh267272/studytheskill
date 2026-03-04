import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module6Telugu } from './data_module6_telugu';

const MODULE_TITLE = 'Module 6: Control Statements';

export const PYTHON_MODULE6_GOAL =
    'Master loops and iteration to automate repetitive tasks in Python.';

const module6Lessons: PythonLesson[] = [
    {
        id: 'py-m6-l1',
        title: 'for Loop',
        slug: 'for-loop',
        explanation:
            'The for loop lets you repeat a block of code once for each item in a sequence — such as a list, a string, or a range of numbers. Python reads the sequence from left to right, assigns each item to a loop variable, and runs the indented body before moving to the next item. When every item has been visited, the loop ends and execution continues with the next unindented line. The built-in range() function is the most common way to generate a sequence of numbers for counting loops.',
        keyPoints: [
            'for variable in sequence: runs the body once per item.',
            'range(n) generates numbers from 0 up to n-1.',
            'range(start, stop) generates numbers from start up to stop-1.',
            'range(start, stop, step) adds a custom step between numbers.',
            'The loop variable updates automatically on each iteration.',
            'Indentation (4 spaces) defines which lines belong to the loop body.',
            'After the last item, execution continues past the loop.'
        ],
        hasEditor: false,
        animationType: 'for-loop'
    },
    {
        id: 'py-m6-l2',
        title: 'while Loop',
        slug: 'while-loop',
        explanation:
            'The while loop repeats a block of code as long as a condition remains True. Before each iteration, Python checks the condition — if it is True, the body runs; if it is False, the loop stops and execution continues with the next unindented line. You must update the condition inside the loop body (e.g. increment a counter), otherwise the loop will run forever (an infinite loop). While loops are ideal when you do not know in advance how many times the code should repeat.',
        keyPoints: [
            'while condition: runs the body as long as the condition is True.',
            'The condition is checked before each iteration, not after.',
            'You must change the condition variable inside the loop to avoid infinite loops.',
            'A counter variable is often initialized before the loop and updated inside it.',
            'while True: creates an intentional infinite loop (stopped with break).',
            'Indentation (4 spaces) defines which lines belong to the loop body.',
            'When the condition becomes False, execution continues past the loop.'
        ],
        hasEditor: false,
        animationType: 'while-loop'
    }
];

export const PYTHON_MODULE6: Module = {
    id: 'py-m6',
    title: MODULE_TITLE,
    priority: 6,
    topics: module6Lessons
};

// Merge Telugu content
PYTHON_MODULE6.topics = PYTHON_MODULE6.topics.map(topic => ({
    ...topic,
    telugu: module6Telugu[topic.id]
}));
