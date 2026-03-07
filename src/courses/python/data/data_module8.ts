import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module8Telugu } from './data_module8_telugu';

const MODULE_TITLE = 'Module 8: Functions';

export const PYTHON_MODULE8_GOAL =
    'Understand how to create, use, and manage reusable blocks of code using Python functions.';

const module8Lessons: PythonLesson[] = [
    {
        id: 'py-m8-l1',
        title: 'Introduction to Functions',
        slug: 'introduction-to-functions',
        explanation: 'A function is a reusable block of code that performs exactly one specific task. Functions allow you to break your program into smaller, modular chunks, reducing repetition and making your code easier to read and maintain.',
        keyPoints: [
            'Functions are defined using the `def` keyword.',
            'Code inside a function does not execute until the function is "called" using parentheses ().',
            'Functions isolate code within their own local scope, protecting the rest of your program from accidental side-effects.'
        ],
        hasEditor: true,
        starterCode: 'def greet():\n    print("Hello, Functions!")\n\ngreet()',
        expectedOutput: 'Hello, Functions!',
        animationType: 'function-animation'
    },
    {
        id: 'py-m8-l2',
        title: 'Function Parameters & Arguments',
        slug: 'function-parameters-arguments',
        explanation: 'Parameters act as placeholders inside a function definition, waiting for data. Arguments are the actual values passed into the function when it is called.',
        keyPoints: [
            'Parameters are variables listed inside the parentheses in the function definition.',
            'Arguments are passed into the function when it is called to provide the actual data.',
            'Passing different arguments allows the same function to produce different results contextually.'
        ],
        hasEditor: true,
        starterCode: 'def greet(name):\n    print("Hi " + name)\n\ngreet("Alice")\ngreet("Bob")',
        expectedOutput: 'Hi Alice\nHi Bob',
        animationType: 'function-parameters-animation'
    },
    {
        id: 'py-m8-l3',
        title: 'The Return Statement',
        slug: 'the-return-statement',
        explanation: 'The `return` keyword is used to send the result of a function\'s execution back to the place where it was called. It also terminates the execution of the function immediately.',
        keyPoints: [
            '`return` passes data from a local function scope back to the global script.',
            'When a `return` statement is executed, the function stops running immediately. Any code after a `return` statement in the same block will not be executed.',
            'If you don\'t explicitly use a `return` statement, Python functions implicitly return `None`.'
        ],
        hasEditor: true,
        starterCode: 'def add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)',
        expectedOutput: '8',
        animationType: 'return-statement-animation'
    },
    {
        id: 'py-m8-l4',
        title: 'Default & Keyword Arguments',
        slug: 'default-keyword-arguments',
        explanation: 'Python functions offer flexibility in how arguments are passed. You can define default values for parameters, and use keyword arguments to pass data out of order based on parameter names.',
        keyPoints: [
            'Default arguments use the `=` assignment in the parameter list.',
            'Default arguments execute when no argument is provided for that parameter.',
            'Keyword arguments allow passing arguments by explicitly naming the parameter (`name="value"`), entirely ignoring position.'
        ],
        hasEditor: true,
        starterCode: 'def profile(name="N/A", age=0):\n    print(name, age)\n\nprofile("Alice", 25)\nprofile()\nprofile(age=99, name="Bob")',
        expectedOutput: 'Alice 25\nN/A 0\nBob 99',
        animationType: 'keyword-arguments-animation'
    },
    {
        id: 'py-m8-l5',
        title: 'Local vs Global Scope',
        slug: 'local-vs-global-scope',
        explanation: 'Variables created inside a function belong to the local scope of that function, and can only be used inside that function. Variables created outside of a function belong to the global scope, and can be used by anyone, both inside and outside of functions.',
        keyPoints: [
            'Global Scope: Variables defined outside any function are global and accessible anywhere.',
            'Local Scope: Variables defined inside a function are local to that function and are destroyed when the function finishes execution.',
            'The "One-Way Glass" Rule: Code inside a function can see and read global variables, but the global script cannot see inside a local function\'s scope.'
        ],
        hasEditor: true,
        starterCode: 'msg = "Hello" # Global\n\ndef greet():\n    name = "Alice" # Local\n    print(msg, name)\n\ngreet()\nprint(name) # This will cause an error',
        expectedOutput: 'Hello Alice\nNameError: name \'name\' is not defined',
        animationType: 'scope-animation'
    },
    {
        id: 'py-m8-l6',
        title: '*args and **kwargs',
        slug: 'args-and-kwargs',
        explanation: 'Sometimes you won\'t know exactly how many arguments will be passed into a function. Python allows you to handle an arbitrary number of arguments using `*args` and `**kwargs`.',
        keyPoints: [
            '`*args` collects any number of extra positional arguments into a tuple. (The `*` is what matters, `args` is just convention).',
            '`**kwargs` collects any number of extra keyword arguments into a dictionary. (The `**` is what matters, `kwargs` is just convention).',
            'When creating a function that accepts both, the order must strictly be: standard arguments, then `*args`, then `**kwargs`.'
        ],
        hasEditor: true,
        starterCode: 'def make_smoothie(*args):\n    print("Ingredients:", args)\n\nmake_smoothie("Apple", "Banana", "Kiwi")\n\ndef build_profile(**kwargs):\n    print("Profile:", kwargs)\n\nbuild_profile(name="Alice", age=25, city="NY")',
        expectedOutput: 'Ingredients: (\'Apple\', \'Banana\', \'Kiwi\')\nProfile: {\'name\': \'Alice\', \'age\': 25, \'city\': \'NY\'}',
        animationType: 'kwargs-animation'
    }
];

export const PYTHON_MODULE8: Module = {
    id: 'py-m8',
    title: MODULE_TITLE,
    priority: 8,
    topics: module8Lessons
};

PYTHON_MODULE8.topics = PYTHON_MODULE8.topics.map(topic => ({
    ...topic,
    telugu: module8Telugu[topic.id]
}));
