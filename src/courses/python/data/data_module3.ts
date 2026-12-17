import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module3Telugu } from './data_module3_telugu';

const MODULE_TITLE = 'Module 3: Data Types';

export const PYTHON_MODULE3_GOAL =
    'Understand the fundamental data types in Python and how to use them.';

const module3Lessons: PythonLesson[] = [
    {
        id: 'py-m3-l1',
        title: 'Int Data Type',
        slug: 'int-data-type',
        explanation: 'In Python, an integer (`int`) is a whole number without a fractional part (no decimals). Integers can be positive, negative, or zero. They are typically used for counting, indexing, and discrete math operations. Python handles arbitrarily large integers, meaning their size is only limited by your computer\'s memory.',
        keyPoints: [
            'Integers are whole numbers: 42, -10, 0.',
            'They contain no decimal point (unlike floats).',
            'Can be positive, negative, or zero.',
            'Python integers can grow indefinitely large.',
            'You can check a value\'s type using type(value), which returns <class \'int\'>.'
        ],
        hasEditor: false,
        animationType: 'int-data-type'
    },
    {
        id: 'py-m3-l2',
        title: 'Float Data Type',
        slug: 'float-data-type',
        explanation: 'In Python, a float (floating-point number) is a number that contains a decimal point or uses scientific notation. It represents real numbers and is typically used when you need more precision than a whole number can provide. Floats in Python are usually implemented as double precision, giving them about 15 significant digits of accuracy.',
        keyPoints: [
            'Floats represent real numbers: 3.14, -1.0, 0.0.',
            'They contain a decimal point or scientific "e" notation.',
            'Floats have limited precision (~15 significant digits of accuracy).',
            'You can check a value\'s type using type(value), which returns <class \'float\'>.'
        ],
        hasEditor: false,
        animationType: 'float-data-type'
    },
    {
        id: 'py-m3-l3',
        title: 'String Data Type',
        slug: 'string-data-type',
        explanation: 'In Python, a string (`str`) is a sequence of characters used to represent text. Strings are created by enclosing characters in single quotes (`\'...\'`), double quotes (`"..."`), or triple quotes (`"""..."""` or `\'\'\'...\'\'\'`) for multiline strings. Strings are immutable, meaning once created, their contents cannot be changed. You can perform various operations on strings like concatenation, repetition, indexing, and slicing.',
        keyPoints: [
            'Strings represent text: "hello", \'Python\'.',
            'Enclosed in single, double, or triple quotes.',
            'Strings are immutable (cannot be changed after creation).',
            'You can access individual characters using indexing (e.g., `text[0]`).',
            'You can check a value\'s type using type(value), which returns <class \'str\'>.'
        ],
        hasEditor: false,
        animationType: 'string-data-type'
    },
    {
        id: 'py-m3-l4',
        title: 'Boolean Data Type',
        slug: 'boolean-data-type',
        explanation: 'In Python, a boolean (`bool`) represents one of two possible states: `True` or `False`. Booleans are essential for controlling the flow of a program, such as deciding whether a piece of code should run (using `if` statements). They are often the result of comparing values or evaluating conditions. Under the hood, Python treats `True` as `1` and `False` as `0`.',
        keyPoints: [
            'Booleans have only two values: `True` or `False`.',
            'They are used for logic and decision making in code.',
            'Comparisons (like `10 > 5`) return a boolean.',
            'Under the hood, `True` acts as `1` and `False` acts as `0`.',
            'You can check a value\'s type using type(value), which returns <class \'bool\'>.'
        ],
        hasEditor: false,
        animationType: 'bool-data-type'
    },
    {
        id: 'py-m3-l5',
        title: 'Type Conversion (Casting)',
        slug: 'type-conversion',
        explanation:
            'Type conversion or "casting" is the process of changing a value from one data type to another. In Python, this can be done implicitly by the interpreter (like adding an `int` and a `float`) or explicitly by the programmer using built-in functions like `int()`, `float()`, `str()`, and `bool()`. This is essential when a specific data type is required for an operation, such as concatenating text with a number.',
        keyPoints: [
            'A conversion returns a value. Save the result if you need it later.',
            'Explicit casting uses functions: `int()`, `float()`, `str()`, `bool()`.',
            '`int(3.9)` truncates the decimal and results in `3`.',
            '`float(5)` adds a decimal making it `5.0`.',
            '`str(25)` turns the number into the text `"25"`.'
        ],
        hasEditor: false,
        animationType: 'type-transformation'
    },
    {
        id: 'py-m3-l6',
        title: 'Reading input with input()',
        slug: 'reading-input-with-input',
        explanation:
            'The built-in input() function pauses your program, shows a prompt in the terminal, and waits for the user to type. When they press Enter, input() returns whatever they typed as a string, which you can store in a variable for later use.',
        keyPoints: [
            'input() always returns a string (text), not a number.',
            'The prompt you pass to input() appears in the terminal before the cursor.',
            'Your program stops and waits at input() until the user presses Enter.',
            'You normally store the result in a variable, such as name = input("Enter your name: ").'
        ],
        hasEditor: false,
        animationType: 'io-input-terminal'
    }
];

export const PYTHON_MODULE3: Module = {
    id: 'py-m3',
    title: MODULE_TITLE,
    priority: 3,
    topics: module3Lessons
};

// Merge Telugu content
PYTHON_MODULE3.topics = PYTHON_MODULE3.topics.map(topic => ({
    ...topic,
    telugu: module3Telugu[topic.id]
}));
