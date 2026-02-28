import { Module } from '../../../types';
import { PythonLesson } from '../types';

const MODULE_TITLE = 'Module 4: Input & Output';

export const PYTHON_MODULE4_GOAL =
    'Learn how to read input from users and display clear, formatted output.';

const module4Lessons: PythonLesson[] = [
    {
        id: 'py-m4-l2',
        title: 'From keyboard to variable',
        slug: 'from-keyboard-to-variable',
        explanation:
            'When a user types an answer at the keyboard, Python turns those characters into a string value and stores it in memory. A variable name, such as age, becomes a label that points to that string so you can reuse it in later calculations or print statements.',
        keyPoints: [
            'User keystrokes are collected and turned into a string value when they press Enter.',
            'A variable like age = input("Enter your age: ") labels that string in memory.',
            'You can pass the same variable into print() multiple times without asking the user again.',
            'To do numeric math with typed input, you convert the string first using int() or float().'
        ],
        hasEditor: false,
        animationType: 'io-data-flow'
    },
    {
        id: 'py-m4-l3',
        title: 'Formatting output with print()',
        slug: 'formatting-output-with-print',
        explanation:
            'The print() function can take many values at once and controls how they appear using its sep and end parameters. By changing sep, you decide what goes between values. By changing end, you decide what is written after the line instead of the default new line character.',
        keyPoints: [
            'By default, print("A", "B", "C") shows A B C with spaces between values.',
            'sep controls what appears between values, for example sep="-" produces A-B-C.',
            'end controls what appears after the printed line; end="..." keeps the cursor on the same line.',
            'The default settings are sep=" " (space) and end="\\n" (new line).'
        ],
        hasEditor: true,
        starterCode:
            'print("A", "B", "C")\nprint("A", "B", "C", sep="-")\nprint("Hello", end="...")\nprint("World")',
        expectedOutput: 'A B C\nA-B-C\nHello...World',
        animationType: 'io-formatting-showcase'
    },
    {
        id: 'py-m4-l4',
        title: 'f-Strings: modern string formatting',
        slug: 'f-strings-modern-string-formatting',
        explanation:
            'An f-string is a normal string literal with an f prefix that contains placeholders in curly braces. At runtime, Python evaluates the expressions inside { } (such as variables or small calculations), converts the results to text, and inserts them into the string to build one final message.',
        keyPoints: [
            'An f-string starts with the letter f or F before the opening quote, for example f"Hello {name}".',
            'Expressions inside { } can be variables or simple calculations, such as {age + 1}.',
            'Python evaluates each expression, converts the result to text, and joins everything into one string.',
            'The final value of an f-string is still just a normal string that you can pass to print() or store in a variable.'
        ],
        hasEditor: true,
        starterCode:
            'name = "Alice"\nage = 19\n\nmessage = f"Hello {name}, you are {age} years old."\nprint(message)',
        expectedOutput: 'Hello Alice, you are 19 years old.',
        animationType: 'io-fstring-template'
    },
    {
        id: 'py-m4-l5',
        title: 'Input and output recap',
        slug: 'input-and-output-recap',
        explanation:
            'Input and output work together as a simple loop: ask the user for information, store it in variables, format a message, and print it back out. Most console programs repeat this pattern with different questions, conversions, and output styles.',
        keyPoints: [
            'Use input() to ask questions and capture what the user types as strings.',
            'Store answers in variables so you can reuse them in calculations and printed messages.',
            'Use int() or float() when you need numeric input for math.',
            'Use print(), sep, end, and f-strings to build clear, friendly output for the user.'
        ],
        hasEditor: false,
        animationType: 'io-recap-strip'
    }
];

export const PYTHON_MODULE4: Module = {
    id: 'py-m4',
    title: MODULE_TITLE,
    priority: 3,
    topics: module4Lessons
};

