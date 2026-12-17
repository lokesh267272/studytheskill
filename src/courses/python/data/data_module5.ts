import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module5Telugu } from './data_module5_telugu';

const MODULE_TITLE = 'Module 5: Conditional Statements';

export const PYTHON_MODULE5_GOAL =
    'Understand how Python makes decisions using conditional statements like if, else, and elif.';

const module5Lessons: PythonLesson[] = [
    {
        id: 'py-m5-l1',
        title: 'if / else Statement',
        slug: 'if-else-statement',
        explanation:
            'The if/else statement is the foundation of decision-making in Python. It lets your program choose between two paths based on whether a condition is True or False. The if block runs when the condition is True; the else block runs when it is False. Python uses indentation (4 spaces) to define which lines belong to each block. The condition can be any expression that evaluates to a boolean — comparisons, logical operators, or even truthy/falsy values.',
        keyPoints: [
            'if checks a condition: if condition: runs the indented block when True.',
            'else provides an alternative: else: runs when the if condition is False.',
            'Indentation matters: Python uses 4 spaces to group block contents.',
            'The condition can use comparison operators: ==, !=, >, <, >=, <=.',
            'You can combine conditions with logical operators: and, or, not.',
            'Only one branch executes: either the if block or the else block, never both.',
            'The colon (:) after if and else is required syntax.'
        ],
        hasEditor: false,
        animationType: 'if-else-statement'
    },
    {
        id: 'py-m5-l2',
        title: 'elif Statement',
        slug: 'elif-statement',
        explanation:
            'The elif keyword (short for "else if") lets you check multiple conditions in sequence. Python evaluates each condition from top to bottom and executes only the first branch whose condition is True — all remaining branches are skipped. You can chain as many elif blocks as you need between the initial if and the final else. This makes elif perfect for situations where you need more than two possible outcomes, like grading systems, menu selections, or categorizing data into multiple groups.',
        keyPoints: [
            'elif is short for "else if" — it adds extra conditions to check.',
            'Python checks conditions top-to-bottom; the first True branch runs.',
            'You can have as many elif branches as needed.',
            'Only one branch ever executes in an if/elif/else chain.',
            'The else block at the end is optional — it catches everything else.',
            'Each elif needs its own condition and a colon (:).',
            'Order matters: place more specific conditions before general ones.'
        ],
        hasEditor: false,
        animationType: 'elif-statement'
    },
    {
        id: 'py-m5-l3',
        title: 'Nested if / else',
        slug: 'nested-if-else',
        explanation:
            'Nested if/else means placing one if/else block inside another. The inner condition is only checked when the outer condition is True. This lets you make multi-layered decisions — for example, first checking if someone is old enough, then checking if they have a ticket. Each nesting level adds 4 more spaces of indentation. While powerful, you should limit nesting to 2-3 levels for readability.',
        keyPoints: [
            'Nested if = an if statement inside another if statement.',
            'The inner block only runs when the outer condition is True.',
            'Each nesting level adds 4 extra spaces of indentation.',
            'Python uses indentation to determine which block code belongs to.',
            'You can nest else blocks inside if blocks and vice versa.',
            'Keep nesting to 2-3 levels max for readable code.',
            'Consider using elif or and/or operators to reduce nesting.'
        ],
        hasEditor: false,
        animationType: 'nested-if-else'
    },
    {
        id: 'py-m5-l4',
        title: 'Interactive Conditional Operators',
        slug: 'interactive-conditional-operators',
        explanation: "A condition splits a program into paths. In the Age Check exercise the test includes 18, so ages 17 and 18 take different paths. Trace each input from Start to the first condition and follow the arrow that matches its result. The labels describe the rule chosen for this exercise.",
        keyPoints: [
            "Predict the output before pressing Run Logic.",
            "Try 17, 18 and 19 to test both sides of the boundary.",
            "Switch to Temperature and see which tests are skipped after the first match."
        ],
        hasEditor: false,
        animationType: 'logic-flow-lab-interactive'
    }
];

export const PYTHON_MODULE5: Module = {
    id: 'py-m5',
    title: MODULE_TITLE,
    priority: 5,
    topics: module5Lessons
};

// Merge Telugu content
PYTHON_MODULE5.topics = PYTHON_MODULE5.topics.map(topic => ({
    ...topic,
    telugu: module5Telugu[topic.id]
}));
