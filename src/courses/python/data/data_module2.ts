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
        explanation: "RAM holds the data a running program uses. Picture the grid below as a simplified map of bytes. Python builds objects from this storage and lets you refer to them by name. An object can occupy many bytes, and several names can refer to the same object.",
        keyPoints: [
            "Each address in this model identifies one byte.",
            "The grid illustrates storage. Python manages the actual addresses for you.",
            "A Python name refers to an object. Two names can share a single list."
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
        explanation: "A Python variable is a name bound to an object. In the box diagram the label is the name and the box represents the object. Assigning a second label to the same box lets you read the same value through either name.",
        keyPoints: [
            "Read x = 10 as binding x to the integer 10.",
            "Python may reuse an existing integer object.",
            "Reading a name before it has been defined can raise NameError."
        ],
        hasEditor: false,
        animationType: 'variable-box'
    },
    {
        id: 'py-m2-l3',
        title: 'Variable Assignment',
        slug: 'variable-assignment',
        explanation:
            'Assignment is the act of connecting a name to a value. When you write x = 10, Python evaluates the expression on the right and binds x to the result. The = sign does not mean "equals" in math — it means "assign this value to this name."',
        keyPoints: [
            'x = 10 means: assign the value 10 to the name x.',
            'Python evaluates the right side first, then binds the name to it.',
            'The = sign is the assignment operator, not a math equality check.'
        ],
        hasEditor: false,
        animationType: 'variable-assignment'
    },
    {
        id: 'py-m2-l4',
        title: 'Reassigning Variables',
        slug: 'reassigning-variables',
        explanation: "Run x = 10 followed by x = 20. Reading x now gives 20. The first integer keeps its value, and another name can still refer to it. Python may reuse an existing object when it evaluates the right side of an assignment.",
        keyPoints: [
            "Assignment changes which object a name refers to.",
            "Changing a shared list in place affects everyone holding that list.",
            "An unreachable object may be collected later. Assignment makes no promise about when memory is released."
        ],
        hasEditor: false,
        animationType: 'reassignment'
    },
    {
        id: 'py-m2-l5',
        title: 'Naming Rules',
        slug: 'naming-rules',
        explanation:
            'For ASCII identifiers, Python variable names must start with a letter or underscore, and can only contain letters, digits, and underscores. Names are case-sensitive, so "score" and "Score" are different variables. You cannot use Python reserved keywords like class, if, or return as variable names.',
        keyPoints: [
            'ASCII names start with a letter (a–z, A–Z) or underscore (_). Python also accepts many Unicode letters.',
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
